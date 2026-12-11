import{o as wf,a as yf,g as Pd,b as bf,p as _f,s as xf,c as Cf,f as $f}from"./theme-5r1ANgOa.js";import{D as kf,c as Sf,a as Lf,s as Af,t as Ef,f as Tf,b as Ae,A as cr,d as Rf}from"./count-installs-BqJ3xqex.js";/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Md=()=>({checkValidity(t){const e=t.input,r={message:"",isValid:!0,invalidKeys:[]};if(!e)return r;let s=!0;if("checkValidity"in e&&(s=e.checkValidity()),s)return r;if(r.isValid=!1,"validationMessage"in e&&(r.message=e.validationMessage),!("validity"in e))return r.invalidKeys.push("customError"),r;for(const i in e.validity){if(i==="valid")continue;const n=i;e.validity[n]&&r.invalidKeys.push(n)}return r}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Od=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pf=Object.defineProperty,Mf=Object.getOwnPropertyDescriptor,zd=t=>{throw TypeError(t)},m=(t,e,r,s)=>{for(var i=s>1?void 0:s?Mf(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&Pf(e,r,i),i},Id=(t,e,r)=>e.has(t)||zd("Cannot "+r),Of=(t,e,r)=>(Id(t,e,"read from private field"),e.get(t)),zf=(t,e,r)=>e.has(t)?zd("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,r),If=(t,e,r,s)=>(Id(t,e,"write to private field"),e.set(t,r),r);/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Vs=globalThis,da=Vs.ShadowRoot&&(Vs.ShadyCSS===void 0||Vs.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ua=Symbol(),ml=new WeakMap;let Fd=class{constructor(e,r,s){if(this._$cssResult$=!0,s!==ua)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=r}get styleSheet(){let e=this.o;const r=this.t;if(da&&e===void 0){const s=r!==void 0&&r.length===1;s&&(e=ml.get(r)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&ml.set(r,e))}return e}toString(){return this.cssText}};const Ff=t=>new Fd(typeof t=="string"?t:t+"",void 0,ua),mt=(t,...e)=>{const r=t.length===1?t[0]:e.reduce((s,i,n)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new Fd(r,t,ua)},Df=(t,e)=>{if(da)t.adoptedStyleSheets=e.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of e){const s=document.createElement("style"),i=Vs.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=r.cssText,t.appendChild(s)}},gl=da?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let r="";for(const s of e.cssRules)r+=s.cssText;return Ff(r)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Bf,defineProperty:Nf,getOwnPropertyDescriptor:Vf,getOwnPropertyNames:jf,getOwnPropertySymbols:Uf,getPrototypeOf:Hf}=Object,Ri=globalThis,vl=Ri.trustedTypes,qf=vl?vl.emptyScript:"",Yf=Ri.reactiveElementPolyfillSupport,qr=(t,e)=>t,ti={toAttribute(t,e){switch(e){case Boolean:t=t?qf:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let r=t;switch(e){case Boolean:r=t!==null;break;case Number:r=t===null?null:Number(t);break;case Object:case Array:try{r=JSON.parse(t)}catch{r=null}}return r}},ha=(t,e)=>!Bf(t,e),wl={attribute:!0,type:String,converter:ti,reflect:!1,useDefault:!1,hasChanged:ha};Symbol.metadata??=Symbol("metadata"),Ri.litPropertyMetadata??=new WeakMap;let Ze=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,r=wl){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(e,r),!r.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(e,s,r);i!==void 0&&Nf(this.prototype,e,i)}}static getPropertyDescriptor(e,r,s){const{get:i,set:n}=Vf(this.prototype,e)??{get(){return this[r]},set(o){this[r]=o}};return{get:i,set(o){const a=i?.call(this);n?.call(this,o),this.requestUpdate(e,a,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??wl}static _$Ei(){if(this.hasOwnProperty(qr("elementProperties")))return;const e=Hf(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(qr("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(qr("properties"))){const r=this.properties,s=[...jf(r),...Uf(r)];for(const i of s)this.createProperty(i,r[i])}const e=this[Symbol.metadata];if(e!==null){const r=litPropertyMetadata.get(e);if(r!==void 0)for(const[s,i]of r)this.elementProperties.set(s,i)}this._$Eh=new Map;for(const[r,s]of this.elementProperties){const i=this._$Eu(r,s);i!==void 0&&this._$Eh.set(i,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const r=[];if(Array.isArray(e)){const s=new Set(e.flat(1/0).reverse());for(const i of s)r.unshift(gl(i))}else e!==void 0&&r.push(gl(e));return r}static _$Eu(e,r){const s=r.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,r=this.constructor.elementProperties;for(const s of r.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Df(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,r,s){this._$AK(e,s)}_$ET(e,r){const s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){const n=(s.converter?.toAttribute!==void 0?s.converter:ti).toAttribute(r,s.type);this._$Em=e,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(e,r){const s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const n=s.getPropertyOptions(i),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:ti;this._$Em=i;const a=o.fromAttribute(r,n.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,r,s,i=!1,n){if(e!==void 0){const o=this.constructor;if(i===!1&&(n=this[e]),s??=o.getPropertyOptions(e),!((s.hasChanged??ha)(n,r)||s.useDefault&&s.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,s))))return;this.C(e,r,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,r,{useDefault:s,reflect:i,wrapped:n},o){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??r??this[e]),n!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(r=void 0),this._$AL.set(e,r)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}const s=this.constructor.elementProperties;if(s.size>0)for(const[i,n]of s){const{wrapped:o}=n,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,n,a)}}let e=!1;const r=this._$AL;try{e=this.shouldUpdate(r),e?(this.willUpdate(r),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(r)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(r)}willUpdate(e){}_$AE(e){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(e){}firstUpdated(e){}};Ze.elementStyles=[],Ze.shadowRootOptions={mode:"open"},Ze[qr("elementProperties")]=new Map,Ze[qr("finalized")]=new Map,Yf?.({ReactiveElement:Ze}),(Ri.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const pa=globalThis,yl=t=>t,ei=pa.trustedTypes,bl=ei?ei.createPolicy("lit-html",{createHTML:t=>t}):void 0,Dd="$lit$",ee=`lit$${Math.random().toFixed(9).slice(2)}$`,Bd="?"+ee,Kf=`<${Bd}>`,ze=document,Wr=()=>ze.createComment(""),Xr=t=>t===null||typeof t!="object"&&typeof t!="function",fa=Array.isArray,Wf=t=>fa(t)||typeof t?.[Symbol.iterator]=="function",xn=`[ 	
\f\r]`,Nr=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_l=/-->/g,xl=/>/g,xe=RegExp(`>|${xn}(?:([^\\s"'>=/]+)(${xn}*=${xn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Cl=/'/g,$l=/"/g,Nd=/^(?:script|style|textarea|title)$/i,Xf=t=>(e,...r)=>({_$litType$:t,strings:e,values:r}),c=Xf(1),ut=Symbol.for("lit-noChange"),k=Symbol.for("lit-nothing"),kl=new WeakMap,Le=ze.createTreeWalker(ze,129);function Vd(t,e){if(!fa(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return bl!==void 0?bl.createHTML(e):e}const Gf=(t,e)=>{const r=t.length-1,s=[];let i,n=e===2?"<svg>":e===3?"<math>":"",o=Nr;for(let a=0;a<r;a++){const l=t[a];let d,h,u=-1,v=0;for(;v<l.length&&(o.lastIndex=v,h=o.exec(l),h!==null);)v=o.lastIndex,o===Nr?h[1]==="!--"?o=_l:h[1]!==void 0?o=xl:h[2]!==void 0?(Nd.test(h[2])&&(i=RegExp("</"+h[2],"g")),o=xe):h[3]!==void 0&&(o=xe):o===xe?h[0]===">"?(o=i??Nr,u=-1):h[1]===void 0?u=-2:(u=o.lastIndex-h[2].length,d=h[1],o=h[3]===void 0?xe:h[3]==='"'?$l:Cl):o===$l||o===Cl?o=xe:o===_l||o===xl?o=Nr:(o=xe,i=void 0);const p=o===xe&&t[a+1].startsWith("/>")?" ":"";n+=o===Nr?l+Kf:u>=0?(s.push(d),l.slice(0,u)+Dd+l.slice(u)+ee+p):l+ee+(u===-2?a:p)}return[Vd(t,n+(t[r]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]};class Gr{constructor({strings:e,_$litType$:r},s){let i;this.parts=[];let n=0,o=0;const a=e.length-1,l=this.parts,[d,h]=Gf(e,r);if(this.el=Gr.createElement(d,s),Le.currentNode=this.el.content,r===2||r===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=Le.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(const u of i.getAttributeNames())if(u.endsWith(Dd)){const v=h[o++],p=i.getAttribute(u).split(ee),g=/([.?@])?(.*)/.exec(v);l.push({type:1,index:n,name:g[2],strings:p,ctor:g[1]==="."?Zf:g[1]==="?"?Qf:g[1]==="@"?tm:Pi}),i.removeAttribute(u)}else u.startsWith(ee)&&(l.push({type:6,index:n}),i.removeAttribute(u));if(Nd.test(i.tagName)){const u=i.textContent.split(ee),v=u.length-1;if(v>0){i.textContent=ei?ei.emptyScript:"";for(let p=0;p<v;p++)i.append(u[p],Wr()),Le.nextNode(),l.push({type:2,index:++n});i.append(u[v],Wr())}}}else if(i.nodeType===8)if(i.data===Bd)l.push({type:2,index:n});else{let u=-1;for(;(u=i.data.indexOf(ee,u+1))!==-1;)l.push({type:7,index:n}),u+=ee.length-1}n++}}static createElement(e,r){const s=ze.createElement("template");return s.innerHTML=e,s}}function dr(t,e,r=t,s){if(e===ut)return e;let i=s!==void 0?r._$Co?.[s]:r._$Cl;const n=Xr(e)?void 0:e._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(t),i._$AT(t,r,s)),s!==void 0?(r._$Co??=[])[s]=i:r._$Cl=i),i!==void 0&&(e=dr(t,i._$AS(t,e.values),i,s)),e}class Jf{constructor(e,r){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:r},parts:s}=this._$AD,i=(e?.creationScope??ze).importNode(r,!0);Le.currentNode=i;let n=Le.nextNode(),o=0,a=0,l=s[0];for(;l!==void 0;){if(o===l.index){let d;l.type===2?d=new _r(n,n.nextSibling,this,e):l.type===1?d=new l.ctor(n,l.name,l.strings,this,e):l.type===6&&(d=new em(n,this,e)),this._$AV.push(d),l=s[++a]}o!==l?.index&&(n=Le.nextNode(),o++)}return Le.currentNode=ze,i}p(e){let r=0;for(const s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,r),r+=s.strings.length-2):s._$AI(e[r])),r++}}class _r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,r,s,i){this.type=2,this._$AH=k,this._$AN=void 0,this._$AA=e,this._$AB=r,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&e?.nodeType===11&&(e=r.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,r=this){e=dr(this,e,r),Xr(e)?e===k||e==null||e===""?(this._$AH!==k&&this._$AR(),this._$AH=k):e!==this._$AH&&e!==ut&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Wf(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==k&&Xr(this._$AH)?this._$AA.nextSibling.data=e:this.T(ze.createTextNode(e)),this._$AH=e}$(e){const{values:r,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=Gr.createElement(Vd(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(r);else{const n=new Jf(i,this),o=n.u(this.options);n.p(r),this.T(o),this._$AH=n}}_$AC(e){let r=kl.get(e.strings);return r===void 0&&kl.set(e.strings,r=new Gr(e)),r}k(e){fa(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let s,i=0;for(const n of e)i===r.length?r.push(s=new _r(this.O(Wr()),this.O(Wr()),this,this.options)):s=r[i],s._$AI(n),i++;i<r.length&&(this._$AR(s&&s._$AB.nextSibling,i),r.length=i)}_$AR(e=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);e!==this._$AB;){const s=yl(e).nextSibling;yl(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class Pi{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,r,s,i,n){this.type=1,this._$AH=k,this._$AN=void 0,this.element=e,this.name=r,this._$AM=i,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=k}_$AI(e,r=this,s,i){const n=this.strings;let o=!1;if(n===void 0)e=dr(this,e,r,0),o=!Xr(e)||e!==this._$AH&&e!==ut,o&&(this._$AH=e);else{const a=e;let l,d;for(e=n[0],l=0;l<n.length-1;l++)d=dr(this,a[s+l],r,l),d===ut&&(d=this._$AH[l]),o||=!Xr(d)||d!==this._$AH[l],d===k?e=k:e!==k&&(e+=(d??"")+n[l+1]),this._$AH[l]=d}o&&!i&&this.j(e)}j(e){e===k?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Zf extends Pi{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===k?void 0:e}}class Qf extends Pi{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==k)}}class tm extends Pi{constructor(e,r,s,i,n){super(e,r,s,i,n),this.type=5}_$AI(e,r=this){if((e=dr(this,e,r,0)??k)===ut)return;const s=this._$AH,i=e===k&&s!==k||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,n=e!==k&&(s===k||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class em{constructor(e,r,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=r,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){dr(this,e)}}const rm={I:_r},sm=pa.litHtmlPolyfillSupport;sm?.(Gr,_r),(pa.litHtmlVersions??=[]).push("3.3.2");const im=(t,e,r)=>{const s=r?.renderBefore??e;let i=s._$litPart$;if(i===void 0){const n=r?.renderBefore??null;s._$litPart$=i=new _r(e.insertBefore(Wr(),n),n,void 0,r??{})}return i._$AI(t),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ma=globalThis;let rr=class extends Ze{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=im(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ut}};rr._$litElement$=!0,rr.finalized=!0,ma.litElementHydrateSupport?.({LitElement:rr});const nm=ma.litElementPolyfillSupport;nm?.({LitElement:rr});(ma.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const T=t=>(e,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const om={attribute:!0,type:String,converter:ti,reflect:!1,hasChanged:ha},am=(t=om,e,r)=>{const{kind:s,metadata:i}=r;let n=globalThis.litPropertyMetadata.get(i);if(n===void 0&&globalThis.litPropertyMetadata.set(i,n=new Map),s==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(r.name,t),s==="accessor"){const{name:o}=r;return{set(a){const l=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,l,t,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,t,a),a}}}if(s==="setter"){const{name:o}=r;return function(a){const l=this[o];e.call(this,a),this.requestUpdate(o,l,t,!0,a)}}throw Error("Unsupported decorator location: "+s)};function f(t){return(e,r)=>typeof r=="object"?am(t,e,r):((s,i,n)=>{const o=i.hasOwnProperty(n);return i.constructor.createProperty(n,s),o?Object.getOwnPropertyDescriptor(i,n):void 0})(t,e,r)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function D(t){return f({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const lm=(t,e,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,r),r);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function B(t,e){return(r,s,i)=>{const n=o=>o.renderRoot?.querySelector(t)??null;return lm(r,s,{get(){return n(this)}})}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cm=mt`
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
`,dm=/;\s+$/;function um(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function Sl(t){const{property:e,value:r,element:s}=t;if(r){let i=s.getAttribute("style")||"";i&&(i.match(dm)||(i+=";"),i+=" ");const n=`${e}: ${r}`;return i.includes(n)?void 0:`${i}${n};`}return null}var js,me=class extends rr{constructor(){super(),zf(this,js,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,r)=>{if(this.internals?.states)try{r?this.internals.states.add(e):this.internals.states.delete(e)}catch(s){if(String(s).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw s}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,r]of t.elementProperties)r.default==="inherit"&&r.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${r.initial}`,!0)}static get styles(){const t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[cm,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,r){Of(this,js)||(this.constructor.elementProperties.forEach((s,i)=>{s.reflect&&this[i]!=null&&this.initialReflectedProperties.set(i,this[i])}),If(this,js,!0)),super.attributeChangedCallback(t,e,r)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,r)=>{t.has(r)&&this[r]==null&&(this[r]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){const r=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});r.error=e,this.dispatchEvent(r)}throw e}}setStyle(t,e){if(!this.style){const r=Sl({property:um(t),value:e,element:this});r&&this.setAttribute("style",r);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){const r=Sl({property:t,value:e,element:this});r&&this.setAttribute("style",r);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};js=new WeakMap;m([f()],me.prototype,"dir",2);m([f()],me.prototype,"lang",2);m([f({type:Boolean,reflect:!0,attribute:"did-ssr"})],me.prototype,"didSSR",2);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hm=()=>({observedAttributes:["custom-error"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),nt=class extends me{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Od))},this.handleInteraction=t=>{const e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[hm()]}static get observedAttributes(){const t=new Set(super.observedAttributes||[]);for(const e of this.validators)if(e.observedAttributes)for(const r of e.observedAttributes)t.add(r);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){const e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){const e=new FormData;for(const r of t)e.append(this.name,r);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){const e=t[0],r=t[1];let s=t[2];s||(s=this.validationTarget),this.internals.setValidity(e,r,s||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){const t=!!this.required,e=this.internals.validity.valid,r=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&r),this.customStates.set("user-valid",e&&r)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){const[e,r]=t;this.internals.setFormValue(e,r)}get allValidators(){const t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}const t=this.allValidators;if(!t?.length)return;const e={customError:!!this.customError},r=this.validationTarget||this.input||void 0;let s="";for(const i of t){const{isValid:n,message:o,invalidKeys:a}=i.checkValidity(this);n||(s||(s=o),a?.length>=0&&a.forEach(l=>e[l]=!0))}s||(s=this.validationMessage),this.setValidity(e,s,r)}};nt.formAssociated=!0;m([f({reflect:!0})],nt.prototype,"name",2);m([f({type:Boolean})],nt.prototype,"disabled",2);m([f({state:!0,attribute:!1})],nt.prototype,"valueHasChanged",2);m([f({state:!0,attribute:!1})],nt.prototype,"hasInteracted",2);m([f({attribute:"custom-error",reflect:!0})],nt.prototype,"customError",2);m([f({attribute:!1,state:!0,type:Object})],nt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ll={small:"s",medium:"m",large:"l"},Al=new Set;function hs(t,e){e in Ll&&!Al.has(`${t}:${e}`)&&(Al.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${Ll[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mi=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=r=>{const s=r.target;(this.slotNames.includes("[default]")&&!s.name||s.name&&this.slotNames.includes(s.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){const t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){const t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ps=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pm=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fm=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ot(t,e){const r={waitUntilFirstUpdate:!1,...e};return(s,i)=>{const{update:n}=s,o=Array.isArray(t)?t:[t];s.update=function(a){o.forEach(l=>{const d=l;if(a.has(d)){const h=a.get(d),u=this[d];h!==u&&(!r.waitUntilFirstUpdate||this.hasUpdated)&&this[i](h,u)}}),n.call(this,a)}}}const co=new Set,tr=new Map;let Vt,ga="ltr",va="en";const jd=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(jd){const t=new MutationObserver(Hd);ga=document.documentElement.dir||"ltr",va=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Ud(...t){t.map(e=>{const r=e.$code.toLowerCase();tr.has(r)?tr.set(r,Object.assign(Object.assign({},tr.get(r)),e)):tr.set(r,e),Vt||(Vt=e)}),Hd()}function Hd(){jd&&(ga=document.documentElement.dir||"ltr",va=document.documentElement.lang||navigator.language),[...co.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}let mm=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){co.add(this.host)}hostDisconnected(){co.delete(this.host)}dir(){return`${this.host.dir||ga}`.toLowerCase()}lang(){const e=`${this.host.lang||va}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Vt?Vt.$code.toLowerCase():"en"}}getTranslationData(e){var r,s;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const n=i.language.toLowerCase(),o=(s=(r=i.region)===null||r===void 0?void 0:r.toLowerCase())!==null&&s!==void 0?s:"",a=tr.get(`${n}-${o}`),l=tr.get(n);return{locale:i,language:n,region:o,primary:a,secondary:l}}exists(e,r){var s;const{primary:i,secondary:n}=this.getTranslationData((s=r.lang)!==null&&s!==void 0?s:this.lang());return r=Object.assign({includeFallback:!1},r),!!(i&&i[e]||n&&n[e]||r.includeFallback&&Vt&&Vt[e])}term(e,...r){const{primary:s,secondary:i}=this.getTranslationData(this.lang());let n;if(s&&s[e])n=s[e];else if(i&&i[e])n=i[e];else if(Vt&&Vt[e])n=Vt[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof n=="function"?n(...r):n}date(e,r){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),r).format(e)}number(e,r){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),r).format(e)}relativeTime(e,r,s){return new Intl.RelativeTimeFormat(this.lang(),s).format(e,r)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qd={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,r)=>`${t} moved to position ${e} of ${r}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,r)=>`${t}, ${e} of ${r}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,r)=>`${t}–${e} of ${r}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Ud(qd);var gm=qd;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fs=class extends mm{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Ud(gm);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const jt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},Oi=t=>(...e)=>({_$litDirective$:t,values:e});let zi=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,r,s){this._$Ct=e,this._$AM=r,this._$Ci=s}_$AS(e,r){return this.update(e,r)}update(e,r){return this.render(...r)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const P=Oi(class extends zi{constructor(t){if(super(t),t.type!==jt.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(const s in e)e[s]&&!this.nt?.has(s)&&this.st.add(s);return this.render(e)}const r=t.element.classList;for(const s of this.st)s in e||(r.remove(s),this.st.delete(s));for(const s in e){const i=!!e[s];i===this.st.has(s)||this.nt?.has(s)||(i?(r.add(s),this.st.add(s)):(r.remove(s),this.st.delete(s)))}return ut}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const q=t=>t??k;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Yd=Symbol.for(""),vm=t=>{if(t?.r===Yd)return t?._$litStatic$},El=(t,...e)=>({_$litStatic$:e.reduce((r,s,i)=>r+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(s)+t[i+1],t[0]),r:Yd}),Tl=new Map,wm=t=>(e,...r)=>{const s=r.length;let i,n;const o=[],a=[];let l,d=0,h=!1;for(;d<s;){for(l=e[d];d<s&&(n=r[d],(i=vm(n))!==void 0);)l+=i+e[++d],h=!0;d!==s&&a.push(n),o.push(l),d++}if(d===s&&o.push(e[s]),h){const u=o.join("$$lit$$");(e=Tl.get(u))===void 0&&(o.raw=o,Tl.set(u,e=o)),r=a}return t(e,...r)},Cn=wm(c);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var F=class extends nt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Mi(this,"[default]","start","end"),this.localize=new fs(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Md()]}handleSizeChange(){hs(this.localName,this.size)}constructLightDOMButton(){const t=document.createElement("button");for(const e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let r=!1;const s=()=>{if(r||(r=!0,window.removeEventListener("click",i),t.defaultPrevented))return;const n=this.constructLightDOMButton();this.parentElement?.append(n),n.click(),n.remove()},i=n=>{n===t&&s()};window.addEventListener("click",i),setTimeout(s)}handleInvalid(){this.dispatchEvent(new Od)}handleLabelSlotChange(){const t=this.labelSlot.assignedNodes({flatten:!0});let e=!1,r=!1,s=!1,i=!1;[...t].forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE){const o=n;o.localName==="wa-icon"?(r=!0,e||(e=o.label!==void 0)):i=!0}else n.nodeType===Node.TEXT_NODE&&(n.textContent?.trim()||"").length>0&&(s=!0)}),this.isIconButton=r&&!s&&!i,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=this.isLink(),e=t?El`a`:El`button`;return Cn`
      <${e}
        part="base button"
        class=${P({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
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
        ${this.withCaret?Cn`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Cn`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};F.shadowRootOptions={...nt.shadowRootOptions,delegatesFocus:!0};F.css=[pm,fm,ps];m([B(".button")],F.prototype,"button",2);m([B("slot:not([name])")],F.prototype,"labelSlot",2);m([D()],F.prototype,"invalid",2);m([D()],F.prototype,"isIconButton",2);m([f()],F.prototype,"title",2);m([f({reflect:!0})],F.prototype,"variant",2);m([f({reflect:!0})],F.prototype,"appearance",2);m([f({reflect:!0})],F.prototype,"size",2);m([ot("size")],F.prototype,"handleSizeChange",1);m([f({attribute:"with-caret",type:Boolean,reflect:!0})],F.prototype,"withCaret",2);m([f({attribute:"with-start",type:Boolean})],F.prototype,"withStart",2);m([f({attribute:"with-end",type:Boolean})],F.prototype,"withEnd",2);m([f({type:Boolean})],F.prototype,"disabled",2);m([f({type:Boolean,reflect:!0})],F.prototype,"loading",2);m([f({type:Boolean,reflect:!0})],F.prototype,"pill",2);m([f()],F.prototype,"type",2);m([f({reflect:!0})],F.prototype,"name",2);m([f({reflect:!0})],F.prototype,"value",2);m([f({reflect:!0})],F.prototype,"href",2);m([f()],F.prototype,"target",2);m([f()],F.prototype,"rel",2);m([f()],F.prototype,"download",2);m([f({attribute:"formaction"})],F.prototype,"formAction",2);m([f({attribute:"formenctype"})],F.prototype,"formEnctype",2);m([f({attribute:"formmethod"})],F.prototype,"formMethod",2);m([f({attribute:"formnovalidate",type:Boolean})],F.prototype,"formNoValidate",2);m([f({attribute:"formtarget"})],F.prototype,"formTarget",2);m([ot("disabled",{waitUntilFirstUpdate:!0})],F.prototype,"handleDisabledChange",1);m([ot("href")],F.prototype,"handleHrefChange",1);m([ot("loading",{waitUntilFirstUpdate:!0})],F.prototype,"handleLoadingChange",1);F=m([T("wa-button")],F);F.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ym=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var uo=class extends me{constructor(){super(...arguments),this.localize=new fs(this)}render(){return c`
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
    `}};uo.css=ym;uo=m([T("wa-spinner")],uo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bm=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _m=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xm=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $n="",kn="";function ri(){return $n||($n=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),$n}function Kd(){return kn||(kn=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),kn}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cm="",ho="";function $m(){return Cm.replace(/\/$/,"")}function km(t){ho=t}function Sm(){if(!ho){const t=document.querySelector("[data-fa-kit-code]");t&&km(t.getAttribute("data-fa-kit-code")||"")}return ho}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rl="7.3.0";function Wd(t,e,r){let s="solid";return e==="chisel"&&(s="chisel-regular"),e==="etch"&&(s="etch-solid"),e==="graphite"&&(s="graphite-thin"),e==="jelly"&&(s="jelly-regular",r==="duo-regular"&&(s="jelly-duo-regular"),r==="fill-regular"&&(s="jelly-fill-regular")),e==="jelly-duo"&&(s="jelly-duo-regular"),e==="jelly-fill"&&(s="jelly-fill-regular"),e==="notdog"&&(r==="solid"&&(s="notdog-solid"),r==="duo-solid"&&(s="notdog-duo-solid")),e==="notdog-duo"&&(s="notdog-duo-solid"),e==="slab"&&((r==="solid"||r==="regular")&&(s="slab-regular"),r==="press-regular"&&(s="slab-press-regular")),e==="slab-press"&&(s="slab-press-regular"),e==="slab-duo"&&(s="slab-duo-regular"),e==="slab-press-duo"&&(s="slab-press-duo-regular"),e==="thumbprint"&&(s="thumbprint-light"),e==="utility"&&(s="utility-semibold"),e==="utility-duo"&&(s="utility-duo-semibold"),e==="utility-fill"&&(s="utility-fill-semibold"),e==="whiteboard"&&(s="whiteboard-semibold"),e==="mosaic"&&(s="mosaic-solid"),e==="pixel"&&(s="pixel-regular"),e==="vellum"&&(s="vellum-solid"),e==="classic"&&(r==="thin"&&(s="thin"),r==="light"&&(s="light"),r==="regular"&&(s="regular"),r==="solid"&&(s="solid")),e==="duotone"&&(r==="thin"&&(s="duotone-thin"),r==="light"&&(s="duotone-light"),r==="regular"&&(s="duotone-regular"),r==="solid"&&(s="duotone")),e==="sharp"&&(r==="thin"&&(s="sharp-thin"),r==="light"&&(s="sharp-light"),r==="regular"&&(s="sharp-regular"),r==="solid"&&(s="sharp-solid")),e==="sharp-duotone"&&(r==="thin"&&(s="sharp-duotone-thin"),r==="light"&&(s="sharp-duotone-light"),r==="regular"&&(s="sharp-duotone-regular"),r==="solid"&&(s="sharp-duotone-solid")),e==="brands"&&(s="brands"),s}function Lm(t,e,r){const s=Wd(t,e,r),i=$m();if(i)return`${i}/${s}/${t}.svg`;const n=Sm();return n.length>0?`https://ka-p.fontawesome.com/releases/v${Rl}/svgs/${s}/${t}.svg?token=${encodeURIComponent(n)}`:`https://ka-f.fontawesome.com/releases/v${Rl}/svgs/${s}/${t}.svg`}var Am={name:"default",resolver:(t,e,r)=>Lm(t,e||ri(),r||Kd()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){const r=e.family||ri(),{variant:s}=e;if(r==="duotone"||r==="sharp-duotone"||r==="notdog-duo"||r==="notdog"&&s==="duo-solid"||r==="jelly-duo"||r==="jelly"&&s==="duo-regular"||r==="utility-duo"||r==="slab-duo"||r==="slab-press-duo"||r==="thumbprint"){const i=[...t.querySelectorAll("path")],n=i.find(a=>!a.hasAttribute("opacity")),o=i.find(a=>a.hasAttribute("opacity"));if(!n||!o)return;if(n.setAttribute("data-duotone-primary",""),o.setAttribute("data-duotone-secondary",""),e.swapOpacity&&n&&o){const a=o.getAttribute("opacity")||"0.4";n.style.setProperty("--path-opacity",a),o.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},Em=Am;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tm={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Rm(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var $s={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Pl=new Map,Pm={name:"system",resolver:(t,e="classic",r="solid")=>{const s=a=>{const l=a?.[r]?.[t]??($s[r]??$s.solid)[t]??$s.regular[t]??$s.regular["circle-question"];return l?Rm(l):""},i=Wd(t,ri(),Kd()),n=Tm[i];if(!n)return s();let o=Pl.get(i);return o||(o=n().then(a=>a.default,()=>{}),Pl.set(i,o)),o.then(s)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},Mm=Pm;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Om=[Em,Mm],Xd=new Set;function zm(t){Xd.add(t)}function Im(t){Xd.delete(t)}function Sn(t){return Om.find(e=>e.name===t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Fm}=rm,Ml=t=>t,Dm=(t,e)=>t?._$litType$!==void 0,Bm=t=>t.strings===void 0,Ol=()=>document.createComment(""),Vr=(t,e,r)=>{const s=t._$AA.parentNode,i=e===void 0?t._$AB:e._$AA;if(r===void 0){const n=s.insertBefore(Ol(),i),o=s.insertBefore(Ol(),i);r=new Fm(n,o,t,t.options)}else{const n=r._$AB.nextSibling,o=r._$AM,a=o!==t;if(a){let l;r._$AQ?.(t),r._$AM=t,r._$AP!==void 0&&(l=t._$AU)!==o._$AU&&r._$AP(l)}if(n!==i||a){let l=r._$AA;for(;l!==n;){const d=Ml(l).nextSibling;Ml(s).insertBefore(l,i),l=d}}}return r},Ce=(t,e,r=t)=>(t._$AI(e,r),t),Nm={},Gd=(t,e=Nm)=>t._$AH=e,Vm=t=>t._$AH,Ln=t=>{t._$AR(),t._$AA.remove()};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jr=Symbol(),ks=Symbol(),An,En=new Map,J=class extends me{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let r;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=c`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;const s=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(s,this),this.svg}try{if(r=await fetch(t,{mode:"cors"}),!r.ok)return r.status===410?jr:ks}catch{return ks}try{const s=document.createElement("div");s.innerHTML=await r.text();const i=s.firstElementChild;if(i?.tagName?.toLowerCase()!=="svg")return jr;An||(An=new DOMParser);const o=An.parseFromString(i.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):jr}catch{return jr}}}connectedCallback(){super.connectedCallback(),zm(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Im(this)}async getIconSource(){const t=Sn(this.library),e=this.family||ri();if(this.name&&t){const r=this.canvas==="auto"||this.autoWidth;let s;try{s=await t.resolver(this.name,e,this.variant,r)}catch{s=void 0}return{url:s,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){const{url:t,fromLibrary:e}=await this.getIconSource(),r=e?Sn(this.library):void 0;if(!t){this.svg=null;return}let s=En.get(t);s||(s=this.resolveIcon(t,r),En.set(t,s));const i=await s;i===ks&&En.delete(t);const n=await this.getIconSource();if(t===n.url){if(Dm(i)){this.svg=i;return}switch(i){case ks:case jr:this.svg=null,this.dispatchEvent(new bm);break;default:this.svg=i.cloneNode(!0),r?.mutator?.(this.svg,this),this.dispatchEvent(new _m)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);const e=Sn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);const r=this.shadowRoot?.querySelector("svg");r&&e?.mutator?.(r,this)}render(){return this.hasUpdated?this.svg:c`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};J.css=xm;m([D()],J.prototype,"svg",2);m([f({reflect:!0})],J.prototype,"name",2);m([f({reflect:!0})],J.prototype,"family",2);m([f({reflect:!0})],J.prototype,"variant",2);m([f({reflect:!0})],J.prototype,"canvas",2);m([f({attribute:"auto-width",type:Boolean,reflect:!0})],J.prototype,"autoWidth",2);m([f({attribute:"swap-opacity",type:Boolean,reflect:!0})],J.prototype,"swapOpacity",2);m([f()],J.prototype,"src",2);m([f()],J.prototype,"label",2);m([f({reflect:!0})],J.prototype,"library",2);m([f({type:Number,reflect:!0})],J.prototype,"rotate",2);m([f({type:String,reflect:!0})],J.prototype,"flip",2);m([f({type:String,reflect:!0})],J.prototype,"animation",2);m([ot("label")],J.prototype,"handleLabelChange",1);m([ot(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],J.prototype,"setIcon",1);J=m([T("wa-icon")],J);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jm=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Jd(t,e){const r=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!r&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&Ym(e)})}var Um=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Hm=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),qm=t=>{const e=t?.localName;if(!e||!!!Um.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;const s=t.type;return!!Hm.get(s)};function Ym(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;const r=Array.from(e.elements),s=r.find(i=>i.type==="submit");if(s){if(s.matches(":disabled"))return;["input","button"].includes(s.localName)?e.requestSubmit(s):s.click();return}r.filter(qm).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Km=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ii=mt`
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
 */const Zd=Oi(class extends zi{constructor(t){if(super(t),t.type!==jt.PROPERTY&&t.type!==jt.ATTRIBUTE&&t.type!==jt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Bm(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===ut||e===k)return e;const r=t.element,s=t.name;if(t.type===jt.PROPERTY){if(e===r[s])return ut}else if(t.type===jt.BOOLEAN_ATTRIBUTE){if(!!e===r.hasAttribute(s))return ut}else if(t.type===jt.ATTRIBUTE&&r.getAttribute(s)===e+"")return ut;return Gd(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var O=class extends nt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new Mi(this,"hint","label"),this.localize=new fs(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Md()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}handleSizeChange(){hs(this.localName,this.size)}handleChange(t){this.value=this.input.value,this.relayNativeEvent(t,{bubbles:!0,composed:!0})}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new jm),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(t){Jd(t,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(t){if(super.updated(t),t.has("value")||t.has("defaultValue")||t.has("type")){const r=["number","date","time","datetime-local"];this.input&&r.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}t.size===1&&t.has("validity")||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,r="none"){this.input.setSelectionRange(t,e,r)}setRangeText(t,e,r,s="preserve"){const i=e??this.input.selectionStart,n=r??this.input.selectionEnd;this.input.setRangeText(t,i,n,s),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),r=this.label?!0:!!t,s=this.hint?!0:!!e,i=this.withClear&&!this.disabled&&!this.readonly,n=(!this.didSSR||this.hasUpdated)&&i&&(typeof this.value=="number"||this.value&&this.value.length>0);return c`
      <label
        part="form-control-label label"
        class=${P({label:!0,"has-label":r})}
        for="input"
        aria-hidden=${r?"false":"true"}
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
          .value=${Zd(this.value??"")}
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
        class=${P({"has-slotted":s})}
        aria-hidden=${s?"false":"true"}
        >${this.hint}</slot
      >
    `}};O.css=[ps,Ii,Km];O.shadowRootOptions={...nt.shadowRootOptions,delegatesFocus:!0};m([B("input")],O.prototype,"input",2);m([f()],O.prototype,"title",2);m([f({reflect:!0})],O.prototype,"type",2);m([D()],O.prototype,"value",1);m([f({attribute:"value",reflect:!0})],O.prototype,"defaultValue",2);m([f({reflect:!0})],O.prototype,"size",2);m([ot("size")],O.prototype,"handleSizeChange",1);m([f({reflect:!0})],O.prototype,"appearance",2);m([f({type:Boolean,reflect:!0})],O.prototype,"pill",2);m([f()],O.prototype,"label",2);m([f({attribute:"hint"})],O.prototype,"hint",2);m([f({attribute:"with-clear",type:Boolean})],O.prototype,"withClear",2);m([f()],O.prototype,"placeholder",2);m([f({type:Boolean,reflect:!0})],O.prototype,"readonly",2);m([f({attribute:"password-toggle",type:Boolean})],O.prototype,"passwordToggle",2);m([f({attribute:"password-visible",type:Boolean})],O.prototype,"passwordVisible",2);m([f({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],O.prototype,"withoutSpinButtons",2);m([f({type:Boolean,reflect:!0})],O.prototype,"required",2);m([f()],O.prototype,"pattern",2);m([f({type:Number})],O.prototype,"minlength",2);m([f({type:Number})],O.prototype,"maxlength",2);m([f()],O.prototype,"min",2);m([f()],O.prototype,"max",2);m([f()],O.prototype,"step",2);m([f()],O.prototype,"autocapitalize",2);m([f({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="off"),toAttribute:t=>t?"on":"off"}})],O.prototype,"autocorrect",2);m([f()],O.prototype,"autocomplete",2);m([f({type:Boolean})],O.prototype,"autofocus",2);m([f()],O.prototype,"enterkeyhint",2);m([f({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],O.prototype,"spellcheck",2);m([f()],O.prototype,"inputmode",2);m([f({attribute:"with-label",type:Boolean})],O.prototype,"withLabel",2);m([f({attribute:"with-hint",type:Boolean})],O.prototype,"withHint",2);m([ot("step",{waitUntilFirstUpdate:!0})],O.prototype,"handleStepChange",1);O=m([T("wa-input")],O);O.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wm=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $t=class extends nt{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){hs(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(t){if(super.updated(t),t.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),t.has("disabled")||t.has("forceDisabled")){const e=this.disabled||this.forceDisabled;this.customStates.set("disabled",e),this.setAttribute("aria-disabled",e?"true":"false"),e?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return c`
      <span part="control" class="control">
        ${this.checked?c`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};$t.css=[Ii,ps,Wm];m([D()],$t.prototype,"checked",2);m([D()],$t.prototype,"forceDisabled",2);m([f({reflect:!0})],$t.prototype,"value",2);m([f({reflect:!0})],$t.prototype,"appearance",2);m([f({reflect:!0})],$t.prototype,"size",2);m([ot("size")],$t.prototype,"handleSizeChange",1);m([f({type:Boolean})],$t.prototype,"disabled",2);$t=m([T("wa-radio")],$t);$t.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xm=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gm=(t={})=>{let{validationElement:e,validationProperty:r}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),r||(r="value");const s={observedAttributes:["required"],message:e?.validationMessage,checkValidity(i){const n={message:"",isValid:!0,invalidKeys:[]};return(i.required??i.hasAttribute("required"))&&!i[r]&&(n.message=typeof s.message=="function"?s.message(i):s.message||"",n.isValid=!1,n.invalidKeys.push("valueMissing")),n}};return s};let Jm="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",Zm=(t=21)=>{let e="",r=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=Jm[r[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function vt(t,e,r){const s=i=>Object.is(i,-0)?0:i;return t<e?s(e):t>r?s(r):s(t)}function Qd(t=""){return`${t}${Zm()}`}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Z=class extends nt{constructor(){super(),this.hasSlotController=new Mi(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=t=>{const e=t.target.closest("wa-radio");if(!e||e.disabled||e.forceDisabled||this.disabled)return;const r=this.value;this.value=e.value,e.checked=!0;const s=this.getAllRadios();for(const i of s)e!==i&&(i.checked=!1,i.setAttribute("tabindex","-1"));this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){const t=[Gm({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:Qd("__wa-radio")})})];return[...super.validators,...t]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){typeof t=="number"&&(t=String(t)),this.valueHasChanged=!0,this._value=t}handleSizeChange(){hs(this.localName,this.size)}get validationTarget(){const t=this.querySelector(":is(wa-radio):not([disabled])");if(t)return t}updated(t){(t.has("disabled")||t.has("size")||t.has("value")||t.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...t){this._value=null,super.formResetCallback(...t),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){const t=this.getAllRadios();if(t.forEach((e,r)=>{this.size&&e.setAttribute("size",this.size),e.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),e.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),e.toggleAttribute("data-wa-radio-first",r===0),e.toggleAttribute("data-wa-radio-inner",r!==0&&r!==t.length-1),e.toggleAttribute("data-wa-radio-last",r===t.length-1),e.forceDisabled=this.disabled}),await Promise.all(t.map(async e=>{await e.updateComplete,e.value===this.value?e.checked=!0:e.checked=!1})),this.disabled)t.forEach(e=>{e.tabIndex=-1});else{const e=t.filter(s=>!s.disabled),r=e.find(s=>s.checked);e.length>0&&(r?e.forEach(s=>{s.tabIndex=s.checked?0:-1}):e.forEach((s,i)=>{s.tabIndex=i===0?0:-1})),t.filter(s=>s.disabled).forEach(s=>{s.tabIndex=-1})}}handleKeyDown(t){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t.key)||this.disabled)return;const e=this.getAllRadios().filter(a=>!a.disabled);if(e.length<=0)return;t.preventDefault();const r=this.value,s=e.find(a=>a.checked)??e[0],i=t.key===" "?0:["ArrowUp","ArrowLeft"].includes(t.key)?-1:1;let n=e.indexOf(s)+i;n||(n=0),n<0&&(n=e.length-1),n>e.length-1&&(n=0);const o=e.some(a=>a.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(a=>{a.checked=!1,o||a.setAttribute("tabindex","-1")}),this.value=e[n].value,e[n].checked=!0,o?e[n].shadowRoot.querySelector("button").focus():(e[n].setAttribute("tabindex","0"),e[n].focus()),this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),t.preventDefault()}focus(t){if(this.disabled)return;const e=this.getAllRadios(),r=e.find(n=>n.checked&&!n.disabled),s=e.find(n=>!n.disabled),i=r||s;i&&i.focus(t)}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),r=this.label?!0:!!t,s=this.hint?!0:!!e;return c`
      <fieldset
        part="form-control"
        class=${P({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":r})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${P({label:!0,"has-label":r})}
          aria-hidden=${r?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <slot part="form-control-input" @slotchange=${this.syncRadioElements}></slot>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${P({"has-slotted":s})}
          aria-hidden=${s?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};Z.css=[ps,Ii,Xm];Z.shadowRootOptions={...nt.shadowRootOptions,delegatesFocus:!0};m([B("slot:not([name])")],Z.prototype,"defaultSlot",2);m([f()],Z.prototype,"label",2);m([f({attribute:"hint"})],Z.prototype,"hint",2);m([f({reflect:!0})],Z.prototype,"name",2);m([f({type:Boolean})],Z.prototype,"disabled",2);m([f({reflect:!0})],Z.prototype,"orientation",2);m([D()],Z.prototype,"value",1);m([f({attribute:"value",reflect:!0})],Z.prototype,"defaultValue",2);m([f({reflect:!0})],Z.prototype,"size",2);m([ot("size")],Z.prototype,"handleSizeChange",1);m([f({type:Boolean,reflect:!0})],Z.prototype,"required",2);m([f({type:Boolean,attribute:"with-label"})],Z.prototype,"withLabel",2);m([f({type:Boolean,attribute:"with-hint"})],Z.prototype,"withHint",2);Z=m([T("wa-radio-group")],Z);Z.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qm=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*tu(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*tu(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function t2(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var Tn=typeof window<"u"&&"ontouchstart"in window,Ss=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=r=>{const s="touches"in r?r.touches[0].clientX:r.clientX,i="touches"in r?r.touches[0].clientY:r.clientY;this.isDragging||!Tn&&r.buttons>1||(this.isDragging=!0,r instanceof PointerEvent&&t2(this.element,r),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(s,i))},this.handleDragStop=r=>{const s="changedTouches"in r?r.changedTouches[0].clientX:r.clientX,i="changedTouches"in r?r.changedTouches[0].clientY:r.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(s,i)},this.handleDragMove=r=>{const s="touches"in r?r.touches[0].clientX:r.clientX,i="touches"in r?r.touches[0].clientY:r.clientY;window.getSelection()?.removeAllRanges(),this.options.move(s,i)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Tn&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Tn&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const eu="important",e2=" !"+eu,rt=Oi(class extends zi{constructor(t){if(super(t),t.type!==jt.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,r)=>{const s=t[r];return s==null?e:e+`${r=r.includes("-")?r:r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(t,[e]){const{style:r}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const s of this.ft)e[s]==null&&(this.ft.delete(s),s.includes("-")?r.removeProperty(s):r[s]=null);for(const s in e){const i=e[s];if(i!=null){this.ft.add(s);const n=typeof i=="string"&&i.endsWith(e2);s.includes("-")||n?r.setProperty(s,n?i.slice(0,-11):i,n?eu:""):r[s]=i}}return ut}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Rn(t,e,r){const s=(t-e)/r;return Math.abs(s-Math.round(s))>1e-9}var r2=()=>({observedAttributes:["min","max","step"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]},r=(s,i,n,o)=>{if(typeof document>"u")return"";const a=document.createElement("input");return a.type="range",a.min=String(i),a.max=String(n),a.step=String(o),a.value=String(s),a.checkValidity(),a.validationMessage};if(t.isRange){const s=t.minValue,i=t.maxValue;if(s<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=r(s,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=r(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){const n=Rn(s,t.min,t.step),o=Rn(i,t.min,t.step);if(n||o){e.isValid=!1,e.invalidKeys.push("stepMismatch");const a=n?s:i;return e.message=r(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{const s=t.value;if(s<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=r(s,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(s>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=r(s,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&Rn(s,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=r(s,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),I=class extends nt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Mi(this,"hint","label"),this.localize=new fs(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,r2()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){const e=this._value??this.minValue??0;return vt(e,this.min,this.max)}const t=this._value??this.defaultValue;return vt(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){hs(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new Ss(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,r)=>{this.setThumbValueFromCoordinates(e,r,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Ss(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,r)=>{this.setThumbValueFromCoordinates(e,r,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Ss(this.track,{start:(e,r)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{const s=this.getValueFromCoordinates(e,r),i=Math.abs(s-this.minValue),n=Math.abs(s-this.maxValue);if(i===n)if(s>this.maxValue)this.activeThumb="max";else if(s<this.minValue)this.activeThumb="min";else{const o=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?r:e,d=this.lastTrackPosition||l;this.lastTrackPosition=l;const h=l>d!==o&&!a||l<d&&a;this.activeThumb=h?"max":"min"}else this.activeThumb=i<=n?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,r,this.activeThumb),this.showRangeTooltips()},move:(e,r)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,r,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Ss(this.slider,{start:(e,r)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,r),this.showTooltip()},move:(e,r)=>{this.setValueFromCoordinates(e,r)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=vt(this.minValue,this.min,this.maxValue),this.maxValue=vt(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){const e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){const e=Number(this.step),r=Number(this.min),s=Number(this.max);t=Math.round((t-r)/e)*e+r,t=vt(t,r,s);const i=n=>(String(n).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(i(e),i(r))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){const r=this.localize.dir()==="rtl",s=this.orientation==="vertical",{top:i,right:n,bottom:o,left:a,height:l,width:d}=this.trackBoundingClientRect,h=s?e:t,u=s?{start:i,end:o,size:l}:{start:a,end:n,size:d},p=(s||r?u.end-h:h-u.start)/u.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*p)}handleBlur(){this.isRange?requestAnimationFrame(()=>{const t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){const e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){const e=this.localize.dir()==="rtl",r=t.target;if(this.disabled||this.readonly||this.isRange&&(r===this.thumbMin?this.activeThumb="min":r===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;const s=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value;let i=s;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),i=this.clampAndRoundToStep(s+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),i=this.clampAndRoundToStep(s-this.step);break;case"Home":t.preventDefault(),i=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),i=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();const n=Math.max(s+(this.max-this.min)/10,s+this.step);i=this.clampAndRoundToStep(n);break;case"PageDown":t.preventDefault();const o=Math.min(s-(this.max-this.min)/10,s-this.step);i=this.clampAndRoundToStep(o);break;case"Enter":Jd(t,this);return}i!==s&&(this.isRange?(this.activeThumb==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),this.updateFormValue()):this.value=vt(i,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){const r=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,r){const s=this.getValueFromCoordinates(t,e),i=r==="min"?this.minValue:this.maxValue;r==="min"?s>this.maxValue?(this.maxValue=s,this.minValue=s):this.minValue=Math.max(this.min,s):s<this.minValue?(this.minValue=s,this.maxValue=s):this.maxValue=Math.min(this.max,s),i!==(r==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){const e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(const t of tu())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){const t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=vt(t,this.min,this.maxValue),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){const t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=vt(t,this.minValue,this.max),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),r=this.label?!0:!!t,s=this.hint?!0:!!e,i=this.hasSlotController.test("reference"),n=P({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),o=[];if(this.withMarkers)for(let v=this.min;v<=this.max;v+=this.step)o.push(this.getPercentageFromValue(v));const a=c`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${P({vh:!r,"has-label":r})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=c`
      <div
        id="hint"
        part="hint"
        class=${P({"has-slotted":s})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,d=this.withMarkers?c`
          <div id="markers" part="markers">
            ${o.map(v=>c`<span part="marker" class="marker" style=${rt({"--position":`${v}%`})}></span>`)}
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
          `:"";if(this.isRange){const v=vt(this.getPercentageFromValue(this.minValue),0,100),p=vt(this.getPercentageFromValue(this.maxValue),0,100);return c`
        ${a}

        <div id="slider" part="slider" class=${n}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${rt({"--start":`${Math.min(v,p)}%`,"--end":`${Math.max(v,p)}%`})}
            ></div>

            ${d}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${rt({"--position":`${v}%`})}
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
              style=${rt({"--position":`${p}%`})}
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
      `}else{const v=vt(this.getPercentageFromValue(this.value),0,100),p=vt(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return c`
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
              style=${rt({"--start":`${p}%`,"--end":`${v}%`})}
            ></div>

            ${d}
            <span id="thumb" part="thumb" style=${rt({"--position":`${v}%`})}></span>
          </div>

          ${h} ${l}
        </div>

        ${u("thumb",this.value)}
      `}}};I.formAssociated=!0;I.observeSlots=!0;I.css=[ps,Ii,Qm];m([B("#slider")],I.prototype,"slider",2);m([B("#thumb")],I.prototype,"thumb",2);m([B("#thumb-min")],I.prototype,"thumbMin",2);m([B("#thumb-max")],I.prototype,"thumbMax",2);m([B("#track")],I.prototype,"track",2);m([B("#tooltip")],I.prototype,"tooltip",2);m([f()],I.prototype,"label",2);m([f({attribute:"hint"})],I.prototype,"hint",2);m([f({reflect:!0})],I.prototype,"name",2);m([f({type:Number,attribute:"min-value"})],I.prototype,"minValue",2);m([f({type:Number,attribute:"max-value"})],I.prototype,"maxValue",2);m([f({attribute:"value",reflect:!0,type:Number})],I.prototype,"defaultValue",2);m([D()],I.prototype,"value",1);m([f({type:Boolean,reflect:!0})],I.prototype,"range",2);m([f({type:Boolean})],I.prototype,"disabled",2);m([f({type:Boolean,reflect:!0})],I.prototype,"readonly",2);m([f({reflect:!0})],I.prototype,"orientation",2);m([f({reflect:!0})],I.prototype,"size",2);m([ot("size")],I.prototype,"handleSizeChange",1);m([f({attribute:"indicator-offset",type:Number})],I.prototype,"indicatorOffset",2);m([f({type:Number})],I.prototype,"min",2);m([f({type:Number})],I.prototype,"max",2);m([f({type:Number})],I.prototype,"step",2);m([f({type:Boolean})],I.prototype,"autofocus",2);m([f({attribute:"tooltip-distance",type:Number})],I.prototype,"tooltipDistance",2);m([f({attribute:"tooltip-placement",reflect:!0})],I.prototype,"tooltipPlacement",2);m([f({attribute:"with-markers",type:Boolean})],I.prototype,"withMarkers",2);m([f({attribute:"with-tooltip",type:Boolean})],I.prototype,"withTooltip",2);m([f({attribute:"with-label",type:Boolean})],I.prototype,"withLabel",2);m([f({attribute:"with-hint",type:Boolean})],I.prototype,"withHint",2);m([f({attribute:!1})],I.prototype,"valueFormatter",2);I=m([T("wa-slider")],I);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var s2=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var i2=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var n2=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var o2=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var a2=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var l2=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var c2=mt`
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
`;const ae=Math.min,qt=Math.max,si=Math.round,Ls=Math.floor,Yt=t=>({x:t,y:t}),d2={left:"right",right:"left",bottom:"top",top:"bottom"};function ru(t,e,r){return qt(t,ae(e,r))}function xr(t,e){return typeof t=="function"?t(e):t}function Ie(t){return t.split("-")[0]}function Cr(t){return t.split("-")[1]}function su(t){return t==="x"?"y":"x"}function wa(t){return t==="y"?"height":"width"}function Ht(t){const e=t[0];return e==="t"||e==="b"?"y":"x"}function ya(t){return su(Ht(t))}function u2(t,e,r){r===void 0&&(r=!1);const s=Cr(t),i=ya(t),n=wa(i);let o=i==="x"?s===(r?"end":"start")?"right":"left":s==="start"?"bottom":"top";return e.reference[n]>e.floating[n]&&(o=ii(o)),[o,ii(o)]}function h2(t){const e=ii(t);return[po(t),e,po(e)]}function po(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}const zl=["left","right"],Il=["right","left"],p2=["top","bottom"],f2=["bottom","top"];function m2(t,e,r){switch(t){case"top":case"bottom":return r?e?Il:zl:e?zl:Il;case"left":case"right":return e?p2:f2;default:return[]}}function g2(t,e,r,s){const i=Cr(t);let n=m2(Ie(t),r==="start",s);return i&&(n=n.map(o=>o+"-"+i),e&&(n=n.concat(n.map(po)))),n}function ii(t){const e=Ie(t);return d2[e]+t.slice(e.length)}function v2(t){var e,r,s,i;return{top:(e=t.top)!=null?e:0,right:(r=t.right)!=null?r:0,bottom:(s=t.bottom)!=null?s:0,left:(i=t.left)!=null?i:0}}function iu(t){return typeof t!="number"?v2(t):{top:t,right:t,bottom:t,left:t}}function ni(t){const{x:e,y:r,width:s,height:i}=t;return{width:s,height:i,top:r,left:e,right:e+s,bottom:r+i,x:e,y:r}}function Fl(t,e,r){let{reference:s,floating:i}=t;const n=Ht(e),o=ya(e),a=wa(o),l=Ie(e),d=n==="y",h=s.x+s.width/2-i.width/2,u=s.y+s.height/2-i.height/2,v=s[a]/2-i[a]/2;let p;switch(l){case"top":p={x:h,y:s.y-i.height};break;case"bottom":p={x:h,y:s.y+s.height};break;case"right":p={x:s.x+s.width,y:u};break;case"left":p={x:s.x-i.width,y:u};break;default:p={x:s.x,y:s.y}}const g=Cr(e);return g&&(p[o]+=v*(g==="end"?1:-1)*(r&&d?-1:1)),p}async function w2(t,e){var r;e===void 0&&(e={});const{x:s,y:i,platform:n,rects:o,elements:a,strategy:l}=t,{boundary:d="clippingAncestors",rootBoundary:h="viewport",elementContext:u="floating",altBoundary:v=!1,padding:p=0}=xr(e,t),g=iu(p),b=a[v?u==="floating"?"reference":"floating":u],_=ni(await n.getClippingRect({element:(r=await(n.isElement==null?void 0:n.isElement(b)))==null||r?b:b.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(a.floating)),boundary:d,rootBoundary:h,strategy:l})),S=u==="floating"?{x:s,y:i,width:o.floating.width,height:o.floating.height}:o.reference,C=await(n.getOffsetParent==null?void 0:n.getOffsetParent(a.floating)),$=await(n.isElement==null?void 0:n.isElement(C))&&await(n.getScale==null?void 0:n.getScale(C))||{x:1,y:1},L=ni(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:S,offsetParent:C,strategy:l}):S);return{top:(_.top-L.top+g.top)/$.y,bottom:(L.bottom-_.bottom+g.bottom)/$.y,left:(_.left-L.left+g.left)/$.x,right:(L.right-_.right+g.right)/$.x}}const y2=50,b2=async(t,e,r)=>{const{placement:s="bottom",strategy:i="absolute",middleware:n=[],platform:o}=r,a=o.detectOverflow?o:{...o,detectOverflow:w2},l=await(o.isRTL==null?void 0:o.isRTL(e));let d=await o.getElementRects({reference:t,floating:e,strategy:i}),{x:h,y:u}=Fl(d,s,l),v=s,p=0;const g={};for(let y=0;y<n.length;y++){const b=n[y];if(!b)continue;const{name:_,fn:S}=b,{x:C,y:$,data:L,reset:R}=await S({x:h,y:u,initialPlacement:s,placement:v,strategy:i,middlewareData:g,rects:d,platform:a,elements:{reference:t,floating:e}});h=C??h,u=$??u,g[_]={...g[_],...L},R&&p<y2&&(p++,typeof R=="object"&&(R.placement&&(v=R.placement),R.rects&&(d=R.rects===!0?await o.getElementRects({reference:t,floating:e,strategy:i}):R.rects),{x:h,y:u}=Fl(d,v,l)),y=-1)}return{x:h,y:u,placement:v,strategy:i,middlewareData:g}},_2=t=>({name:"arrow",options:t,async fn(e){const{x:r,y:s,placement:i,rects:n,platform:o,elements:a,middlewareData:l}=e,{element:d,padding:h=0}=xr(t,e)||{};if(d==null)return{};const u=iu(h),v={x:r,y:s},p=ya(i),g=wa(p),y=await o.getDimensions(d),b=p==="y",_=b?"top":"left",S=b?"bottom":"right",C=b?"clientHeight":"clientWidth",$=n.reference[g]+n.reference[p]-v[p]-n.floating[g],L=v[p]-n.reference[p],R=await(o.getOffsetParent==null?void 0:o.getOffsetParent(d));let A=R?R[C]:0;(!A||!await(o.isElement==null?void 0:o.isElement(R)))&&(A=a.floating[C]||n.floating[g]);const M=$/2-L/2,et=A/2-y[g]/2-1,K=ae(u[_],et),dt=ae(u[S],et),Zt=A-y[g]-dt,Et=A/2-y[g]/2+M,_t=ru(K,Et,Zt),be=!l.arrow&&Cr(i)!=null&&Et!==_t&&n.reference[g]/2-(Et<K?K:dt)-y[g]/2<0,Nt=be?Et<K?Et-K:Et-Zt:0;return{[p]:v[p]+Nt,data:{[p]:_t,centerOffset:Et-_t-Nt,...be&&{alignmentOffset:Nt}},reset:be}}}),x2=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var r,s;const{placement:i,middlewareData:n,rects:o,initialPlacement:a,platform:l,elements:d}=e,{mainAxis:h=!0,crossAxis:u=!0,fallbackPlacements:v,fallbackStrategy:p="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:y=!0,...b}=xr(t,e);if((r=n.arrow)!=null&&r.alignmentOffset)return{};const _=Ie(i),S=Ht(a),C=Ie(a)===a,$=await(l.isRTL==null?void 0:l.isRTL(d.floating)),L=v||(C||!y?[ii(a)]:h2(a)),R=g!=="none";!v&&R&&L.push(...g2(a,y,g,$));const A=[a,...L],M=await l.detectOverflow(e,b),et=[];let K=((s=n.flip)==null?void 0:s.overflows)||[];if(h&&et.push(M[_]),u){const _t=u2(i,o,$);et.push(M[_t[0]],M[_t[1]])}if(K=[...K,{placement:i,overflows:et}],!et.every(_t=>_t<=0)){var dt,Zt;const _t=(((dt=n.flip)==null?void 0:dt.index)||0)+1,be=A[_t];if(be&&(!(u==="alignment"?S!==Ht(be):!1)||K.every(xt=>Ht(xt.placement)===S?xt.overflows[0]>0:!0)))return{data:{index:_t,overflows:K},reset:{placement:be}};let Nt=(Zt=K.filter(_e=>_e.overflows[0]<=0).sort((_e,xt)=>_e.overflows[1]-xt.overflows[1])[0])==null?void 0:Zt.placement;if(!Nt)switch(p){case"bestFit":{var Et;const _e=(Et=K.filter(xt=>{if(R){const Qt=Ht(xt.placement);return Qt===S||Qt==="y"}return!0}).map(xt=>[xt.placement,xt.overflows.filter(Qt=>Qt>0).reduce((Qt,vf)=>Qt+vf,0)]).sort((xt,Qt)=>xt[1]-Qt[1])[0])==null?void 0:Et[0];_e&&(Nt=_e);break}case"initialPlacement":Nt=a;break}if(i!==Nt)return{reset:{placement:Nt}}}return{}}}},C2=new Set(["left","top"]);async function $2(t,e){const{placement:r,platform:s,elements:i}=t,n=await(s.isRTL==null?void 0:s.isRTL(i.floating)),o=Ie(r),a=Cr(r),l=Ht(r)==="y",d=C2.has(o)?-1:1,h=n&&l?-1:1,u=xr(e,t);let{mainAxis:v,crossAxis:p,alignmentAxis:g}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof g=="number"&&(p=a==="end"?g*-1:g),l?{x:p*h,y:v*d}:{x:v*d,y:p*h}}const k2=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var r,s;const{x:i,y:n,placement:o,middlewareData:a}=e,l=await $2(e,t);return o===((r=a.offset)==null?void 0:r.placement)&&(s=a.arrow)!=null&&s.alignmentOffset?{}:{x:i+l.x,y:n+l.y,data:{...l,placement:o}}}}},S2=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){const{x:r,y:s,placement:i,platform:n}=e,{mainAxis:o=!0,crossAxis:a=!1,limiter:l={fn:S=>{let{x:C,y:$}=S;return{x:C,y:$}}},...d}=xr(t,e),h={x:r,y:s},u=await n.detectOverflow(e,d),v=Ht(i),p=su(v);let g=h[p],y=h[v];const b=(S,C)=>ru(C+u[S==="y"?"top":"left"],C,C-u[S==="y"?"bottom":"right"]);o&&(g=b(p,g)),a&&(y=b(v,y));const _=l.fn({...e,[p]:g,[v]:y});return{..._,data:{x:_.x-r,y:_.y-s,enabled:{[p]:o,[v]:a}}}}}},L2=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){const{placement:r,rects:s,platform:i,elements:n}=e,{apply:o=()=>{},...a}=xr(t,e),l=await i.detectOverflow(e,a),d=Ie(r),h=Cr(r),u=Ht(r)==="y",{width:v,height:p}=s.floating;let g,y;d==="top"||d==="bottom"?(g=d,y=h===(await(i.isRTL==null?void 0:i.isRTL(n.floating))?"start":"end")?"left":"right"):(y=d,g=h==="end"?"top":"bottom");const b=p-l.top-l.bottom,_=v-l.left-l.right,S=ae(p-l[g],b),C=ae(v-l[y],_),$=e.middlewareData.shift,L=!$;let R=S,A=C;$!=null&&$.enabled.x&&(A=_),$!=null&&$.enabled.y&&(R=b),L&&!h&&(u?A=v-2*qt(l.left,l.right):R=p-2*qt(l.top,l.bottom)),await o({...e,availableWidth:A,availableHeight:R});const M=await i.getDimensions(n.floating);return v!==M.width||p!==M.height?{reset:{rects:!0}}:{}}}};function Fi(){return typeof window<"u"}function $r(t){return nu(t)?(t.nodeName||"").toLowerCase():"#document"}function at(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function Gt(t){var e;return(e=(nu(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function nu(t){return Fi()?t instanceof Node||t instanceof at(t).Node:!1}function Mt(t){return Fi()?t instanceof Element||t instanceof at(t).Element:!1}function ge(t){return Fi()?t instanceof HTMLElement||t instanceof at(t).HTMLElement:!1}function Dl(t){return!Fi()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof at(t).ShadowRoot}function Di(t){const{overflow:e,overflowX:r,overflowY:s,display:i}=Ot(t);return/auto|scroll|overlay|hidden|clip/.test(e+s+r)&&i!=="inline"&&i!=="contents"}function A2(t){return/^(table|td|th)$/.test($r(t))}function Bi(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}const E2=/transform|translate|scale|rotate|perspective|filter/,T2=/paint|layout|strict|content/,$e=t=>!!t&&t!=="none";let Pn;function Ni(t){const e=Mt(t)?Ot(t):t;return $e(e.transform)||$e(e.translate)||$e(e.scale)||$e(e.rotate)||$e(e.perspective)||!ba()&&($e(e.backdropFilter)||$e(e.filter))||E2.test(e.willChange||"")||T2.test(e.contain||"")}function R2(t){let e=Fe(t);for(;ge(e)&&!Jr(e);){if(Ni(e))return e;if(Bi(e))return null;e=Fe(e)}return null}function ba(){return Pn==null&&(Pn=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Pn}function Jr(t){return/^(html|body|#document)$/.test($r(t))}function Ot(t){return at(t).getComputedStyle(t)}function Vi(t){return Mt(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function Fe(t){if($r(t)==="html")return t;const e=t.assignedSlot||t.parentNode||Dl(t)&&t.host||Gt(t);return Dl(e)?e.host:e}function ou(t){const e=Fe(t);return Jr(e)?(t.ownerDocument||t).body:ge(e)&&Di(e)?e:ou(e)}function ur(t,e,r){var s;e===void 0&&(e=[]),r===void 0&&(r=!0);const i=ou(t),n=i===((s=t.ownerDocument)==null?void 0:s.body),o=at(i);if(n){const a=fo(o);return e.concat(o,o.visualViewport||[],Di(i)?i:[],a&&r?ur(a):[])}else return e.concat(i,ur(i,[],r))}function fo(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function au(t){const e=Ot(t);let r=parseFloat(e.width)||0,s=parseFloat(e.height)||0;const i=ge(t),n=i?t.offsetWidth:r,o=i?t.offsetHeight:s,a=si(r)!==n||si(s)!==o;return a&&(r=n,s=o),{width:r,height:s,$:a}}function _a(t){return Mt(t)?t:t.contextElement}function sr(t){const e=_a(t);if(!ge(e))return Yt(1);const r=e.getBoundingClientRect(),{width:s,height:i,$:n}=au(e);let o=(n?si(r.width):r.width)/s,a=(n?si(r.height):r.height)/i;return(!o||!Number.isFinite(o))&&(o=1),(!a||!Number.isFinite(a))&&(a=1),{x:o,y:a}}const P2=Yt(0);function lu(t){const e=at(t);return!ba()||!e.visualViewport?P2:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function M2(t,e,r){return e===void 0&&(e=!1),!!r&&e&&r===at(t)}function De(t,e,r,s){e===void 0&&(e=!1),r===void 0&&(r=!1);const i=t.getBoundingClientRect(),n=_a(t);let o=Yt(1);e&&(s?Mt(s)&&(o=sr(s)):o=sr(t));const a=M2(n,r,s)?lu(n):Yt(0);let l=(i.left+a.x)/o.x,d=(i.top+a.y)/o.y,h=i.width/o.x,u=i.height/o.y;if(n&&s){const v=at(n),p=Mt(s)?at(s):s;let g=v,y=fo(g);for(;y&&p!==g;){const b=sr(y),_=y.getBoundingClientRect(),S=Ot(y),C=_.left+(y.clientLeft+parseFloat(S.paddingLeft))*b.x,$=_.top+(y.clientTop+parseFloat(S.paddingTop))*b.y;l*=b.x,d*=b.y,h*=b.x,u*=b.y,l+=C,d+=$,g=at(y),y=fo(g)}}return ni({width:h,height:u,x:l,y:d})}function ji(t,e){const r=Vi(t).scrollLeft;return e?e.left+r:De(Gt(t)).left+r}function cu(t,e){const r=t.getBoundingClientRect(),s=r.left+e.scrollLeft-ji(t,r),i=r.top+e.scrollTop;return{x:s,y:i}}function O2(t){let{elements:e,rect:r,offsetParent:s,strategy:i}=t;const n=i==="fixed",o=Gt(s),a=e?Bi(e.floating):!1;if(s===o||a&&n)return r;let l={scrollLeft:0,scrollTop:0},d=Yt(1);const h=Yt(0),u=ge(s);if((u||!n)&&(($r(s)!=="body"||Di(o))&&(l=Vi(s)),u)){const p=De(s);d=sr(s),h.x=p.x+s.clientLeft,h.y=p.y+s.clientTop}const v=o&&!u&&!n?cu(o,l):Yt(0);return{width:r.width*d.x,height:r.height*d.y,x:r.x*d.x-l.scrollLeft*d.x+h.x+v.x,y:r.y*d.y-l.scrollTop*d.y+h.y+v.y}}function z2(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function I2(t){const e=Vi(t),r=t.ownerDocument.body,s=qt(t.scrollWidth,t.clientWidth,r.scrollWidth,r.clientWidth),i=qt(t.scrollHeight,t.clientHeight,r.scrollHeight,r.clientHeight);let n=-e.scrollLeft+ji(t);const o=-e.scrollTop;return Ot(r).direction==="rtl"&&(n+=qt(t.clientWidth,r.clientWidth)-s),{width:s,height:i,x:n,y:o}}const F2=25;function D2(t,e,r){r===void 0&&(r="viewport");const s=r==="layoutViewport",i=at(t),n=Gt(t),o=i.visualViewport;let a=n.clientWidth,l=n.clientHeight,d=0,h=0;if(o){const v=!ba()||e==="fixed";s?v||(d=-o.offsetLeft,h=-o.offsetTop):(a=o.width,l=o.height,v&&(d=o.offsetLeft,h=o.offsetTop))}if(ji(n)<=0){const v=n.ownerDocument,p=v.body,g=getComputedStyle(p),y=v.compatMode==="CSS1Compat"&&parseFloat(g.marginLeft)+parseFloat(g.marginRight)||0,b=Math.abs(n.clientWidth-p.clientWidth-y),_=getComputedStyle(n).scrollbarGutter==="stable both-edges"?b/2:b;_<=F2&&(a-=_)}return{width:a,height:l,x:d,y:h}}function B2(t,e){const r=De(t,!0,e==="fixed"),s=r.top+t.clientTop,i=r.left+t.clientLeft,n=sr(t),o=t.clientWidth*n.x,a=t.clientHeight*n.y,l=i*n.x,d=s*n.y;return{width:o,height:a,x:l,y:d}}function Bl(t,e,r){let s;if(e==="viewport"||e==="layoutViewport")s=D2(t,r,e);else if(e==="document")s=I2(Gt(t));else if(Mt(e))s=B2(e,r);else{const i=lu(t);s={x:e.x-i.x,y:e.y-i.y,width:e.width,height:e.height}}return ni(s)}function N2(t,e){const r=e.get(t);if(r)return r;let s=ur(t,[],!1).filter(a=>Mt(a)&&$r(a)!=="body"),i=null;const n=Ot(t).position==="fixed";let o=n?Fe(t):t;for(;Mt(o)&&!Jr(o);){const a=Ot(o),l=Ni(o),d=i?i.position:n?"fixed":"";!l&&(d==="fixed"||d==="absolute"&&a.position==="static")?s=s.filter(u=>u!==o):i=a,o=Fe(o)}return e.set(t,s),s}function V2(t){let{element:e,boundary:r,rootBoundary:s,strategy:i}=t;const o=[...r==="clippingAncestors"?Bi(e)?[]:N2(e,this._c):[].concat(r),s],a=Bl(e,o[0],i);let l=a.top,d=a.right,h=a.bottom,u=a.left;for(let v=1;v<o.length;v++){const p=Bl(e,o[v],i);l=qt(p.top,l),d=ae(p.right,d),h=ae(p.bottom,h),u=qt(p.left,u)}return{width:d-u,height:h-l,x:u,y:l}}function j2(t){const{width:e,height:r}=au(t);return{width:e,height:r}}function U2(t,e,r){const s=ge(e),i=Gt(e),n=r==="fixed",o=De(t,!0,n,e);let a={scrollLeft:0,scrollTop:0};const l=Yt(0);if((s||!n)&&(($r(e)!=="body"||Di(i))&&(a=Vi(e)),s)){const v=De(e,!0,n,e);l.x=v.x+e.clientLeft,l.y=v.y+e.clientTop}!s&&i&&(l.x=ji(i));const d=i&&!s&&!n?cu(i,a):Yt(0),h=o.left+a.scrollLeft-l.x-d.x,u=o.top+a.scrollTop-l.y-d.y;return{x:h,y:u,width:o.width,height:o.height}}function Mn(t){return Ot(t).position==="static"}function Nl(t,e){if(!ge(t)||Ot(t).position==="fixed")return null;if(e)return e(t);let r=t.offsetParent;return Gt(t)===r&&(r=r.ownerDocument.body),r}function du(t,e){const r=at(t);if(Bi(t))return r;if(!ge(t)){let i=Fe(t);for(;i&&!Jr(i);){if(Mt(i)&&!Mn(i))return i;i=Fe(i)}return r}let s=Nl(t,e);for(;s&&A2(s)&&Mn(s);)s=Nl(s,e);return s&&Jr(s)&&Mn(s)&&!Ni(s)?r:s||R2(t)||r}const H2=async function(t){const e=this.getOffsetParent||du,r=this.getDimensions,s=await r(t.floating);return{reference:U2(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:s.width,height:s.height}}};function q2(t){return Ot(t).direction==="rtl"}const Us={convertOffsetParentRelativeRectToViewportRelativeRect:O2,getDocumentElement:Gt,getClippingRect:V2,getOffsetParent:du,getElementRects:H2,getClientRects:z2,getDimensions:j2,getScale:sr,isElement:Mt,isRTL:q2};function uu(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function Y2(t,e,r){let s=null,i;const n=Gt(t);function o(){var h;clearTimeout(i),(h=s)==null||h.disconnect(),s=null}function a(h,u){h===void 0&&(h=!1),u===void 0&&(u=1),o();const v=t.getBoundingClientRect(),{left:p,top:g,width:y,height:b}=v;if(h||e(),!y||!b)return;const _=Ls(g),S=Ls(n.clientWidth-(p+y)),C=Ls(n.clientHeight-(g+b)),$=Ls(p),R={rootMargin:-_+"px "+-S+"px "+-C+"px "+-$+"px",threshold:qt(0,ae(1,u))||1};let A=!0;function M(et){const K=et[0].intersectionRatio;if(!uu(v,t.getBoundingClientRect()))return a();if(K!==u){if(!A)return a();K?a(!1,K):i=setTimeout(()=>{a(!1,1e-7)},1e3)}A=!1}try{s=new IntersectionObserver(M,{...R,root:n.ownerDocument})}catch{s=new IntersectionObserver(M,R)}s.observe(t)}const l=at(t),d=()=>a(r);return l.addEventListener("resize",d),a(!0),()=>{l.removeEventListener("resize",d),o()}}function K2(t,e,r,s){s===void 0&&(s={});const{ancestorScroll:i=!0,ancestorResize:n=!0,elementResize:o=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=s,d=_a(t),h=i||n?[...d?ur(d):[],...e?ur(e):[]]:[];h.forEach(_=>{i&&_.addEventListener("scroll",r),n&&_.addEventListener("resize",r)});const u=d&&a?Y2(d,r,n):null;let v=-1,p=null;o&&(p=new ResizeObserver(_=>{let[S]=_;S&&S.target===d&&p&&e&&(p.unobserve(e),cancelAnimationFrame(v),v=requestAnimationFrame(()=>{var C;(C=p)==null||C.observe(e)})),r()}),d&&!l&&p.observe(d),e&&p.observe(e));let g,y=l?De(t):null;l&&b();function b(){const _=De(t);y&&!uu(y,_)&&r(),y=_,g=requestAnimationFrame(b)}return r(),()=>{var _;h.forEach(S=>{i&&S.removeEventListener("scroll",r),n&&S.removeEventListener("resize",r)}),u?.(),(_=p)==null||_.disconnect(),p=null,l&&cancelAnimationFrame(g)}}const W2=k2,X2=S2,G2=x2,Vl=L2,J2=_2,Z2=(t,e,r)=>{const s=new Map,i=r??{},n={...Us,...i.platform,_c:s};return b2(t,e,{...i,platform:n})};function Q2(t){return t0(t)}function On(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function t0(t){for(let e=t;e;e=On(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=On(t);e;e=On(e)){if(!(e instanceof Element))continue;const r=getComputedStyle(e);if(r.display!=="contents"&&(r.position!=="static"||Ni(r)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function jl(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var e0=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),V=class extends me{constructor(){super(...arguments),this.localize=new fs(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){const t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),r=this.placement.includes("top")||this.placement.includes("bottom");let s=0,i=0,n=0,o=0,a=0,l=0,d=0,h=0;r?t.top<e.top?(s=t.left,i=t.bottom,n=t.right,o=t.bottom,a=e.left,l=e.top,d=e.right,h=e.top):(s=e.left,i=e.bottom,n=e.right,o=e.bottom,a=t.left,l=t.top,d=t.right,h=t.top):t.left<e.left?(s=t.right,i=t.top,n=e.left,o=e.top,a=t.right,l=t.bottom,d=e.left,h=e.bottom):(s=e.right,i=e.top,n=t.left,o=t.top,a=e.right,l=e.bottom,d=t.left,h=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${s}px`),this.style.setProperty("--hover-bridge-top-left-y",`${i}px`),this.style.setProperty("--hover-bridge-top-right-x",`${n}px`),this.style.setProperty("--hover-bridge-top-right-y",`${o}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${d}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${h}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=e0,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||jl(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();const t=K2(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;const t=[W2({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(Vl({apply:({rects:s})=>{const i=this.sync==="width"||this.sync==="both",n=this.sync==="height"||this.sync==="both";this.popup.style.width=i?`${s.reference.width}px`:"",this.popup.style.height=n?`${s.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!jl(this.anchor)&&this.boundary==="scroll"&&(e=ur(this.anchorEl).filter(s=>s instanceof Element)),this.flip&&t.push(G2({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(X2({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(Vl({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:s,availableHeight:i})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${i}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${s}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(J2({element:this.arrowEl,padding:this.arrowPadding}));const r=this.SUPPORTS_POPOVER?s=>Us.getOffsetParent(s,Q2):Us.getOffsetParent;Z2(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Us,getOffsetParent:r}}).then(({x:s,y:i,middlewareData:n,placement:o})=>{const a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[o.split("-")[0]];if(this.setAttribute("data-current-placement",o),Object.assign(this.popup.style,{left:`${s}px`,top:`${i}px`}),this.arrow){const d=n.arrow.x,h=n.arrow.y;let u="",v="",p="",g="";if(this.arrowPlacement==="start"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",v=a?y:"",g=a?"":y}else if(this.arrowPlacement==="end"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";v=a?"":y,g=a?y:"",p=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(g=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof h=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(g=typeof d=="number"?`${d}px`:"",u=typeof h=="number"?`${h}px`:"");Object.assign(this.arrowEl.style,{top:u,right:v,bottom:p,left:g,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new l2)}render(){return c`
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
    `}};V.css=c2;m([B(".popup")],V.prototype,"popup",2);m([B(".arrow")],V.prototype,"arrowEl",2);m([f({attribute:!1,type:Boolean})],V.prototype,"SUPPORTS_POPOVER",2);m([f()],V.prototype,"anchor",2);m([f({type:Boolean,reflect:!0})],V.prototype,"active",2);m([f({reflect:!0})],V.prototype,"placement",2);m([f()],V.prototype,"boundary",2);m([f({type:Number})],V.prototype,"distance",2);m([f({type:Number})],V.prototype,"skidding",2);m([f({type:Boolean})],V.prototype,"arrow",2);m([f({attribute:"arrow-placement"})],V.prototype,"arrowPlacement",2);m([f({attribute:"arrow-padding",type:Number})],V.prototype,"arrowPadding",2);m([f({type:Boolean})],V.prototype,"flip",2);m([f({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],V.prototype,"flipFallbackPlacements",2);m([f({attribute:"flip-fallback-strategy"})],V.prototype,"flipFallbackStrategy",2);m([f({type:Object})],V.prototype,"flipBoundary",2);m([f({attribute:"flip-padding",type:Number})],V.prototype,"flipPadding",2);m([f({type:Boolean})],V.prototype,"shift",2);m([f({type:Object})],V.prototype,"shiftBoundary",2);m([f({attribute:"shift-padding",type:Number})],V.prototype,"shiftPadding",2);m([f({attribute:"auto-size"})],V.prototype,"autoSize",2);m([f()],V.prototype,"sync",2);m([f({type:Object})],V.prototype,"autoSizeBoundary",2);m([f({attribute:"auto-size-padding",type:Number})],V.prototype,"autoSizePadding",2);m([f({attribute:"hover-bridge",type:Boolean})],V.prototype,"hoverBridge",2);V=m([T("wa-popup")],V);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ee=[];function r0(t){mo(t),Ee.push(t)}function mo(t){for(let e=Ee.length-1;e>=0;e--)if(Ee[e]===t){Ee.splice(e,1);break}}function s0(t){return Ee.length>0&&Ee[Ee.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ul(t,e){return new Promise(r=>{function s(i){i.target===t&&(t.removeEventListener(e,s),r())}t.addEventListener(e,s)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Hl(t,e){t.getAnimations(),t.classList.add(e),await new Promise(s=>requestAnimationFrame(()=>s()));const r=[];for(const s of t.getAnimations())s instanceof CSSAnimation&&s.effect?.getComputedTiming().endTime!==1/0&&r.push(s.finished);await Promise.allSettled(r),t.classList.remove(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ql(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var Y=class extends me{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&s0(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{const e=t.relatedTarget,r=!!(e&&this.anchor&&ql(this.anchor,e)),s=!!(e&&ql(this,e));r||s||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Qd("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),mo(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){const s=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);s.includes(e)||(s.push(e),t.setAttribute("aria-labelledby",s.join(" ")))}removeFromAriaLabelledBy(t,e){const i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(n=>n!==e);i.length>0?t.setAttribute("aria-labelledby",i.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}const t=new i2;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),r0(this)),this.body.hidden=!1,this.popup.active=!0,await Hl(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new a2)}else{const t=new n2;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),mo(this),await Hl(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new o2)}}handleForChange(){const t=this.getRootNode?.();if(!t)return;const e=this.for?t.getElementById?.(this.for):null,r=this.anchor;if(e===r)return;this.dismissedByPress=!1;const{signal:s}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:s}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:s}),e.addEventListener("click",this.handleClick,{signal:s}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:s}),e.addEventListener("mouseover",this.handleMouseOver,{signal:s}),e.addEventListener("mouseout",this.handleMouseOut,{signal:s})),r&&(this.removeFromAriaLabelledBy(r,this.id),r.removeEventListener("blur",this.handleBlur,{capture:!0}),r.removeEventListener("focus",this.handleFocus,{capture:!0}),r.removeEventListener("click",this.handleClick),r.removeEventListener("pointerdown",this.handlePointerDown),r.removeEventListener("mouseover",this.handleMouseOver),r.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Ul(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Ul(this,"wa-after-hide")}render(){return c`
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
    `}};Y.css=s2;Y.dependencies={"wa-popup":V};m([B("slot:not([name])")],Y.prototype,"defaultSlot",2);m([B(".body")],Y.prototype,"body",2);m([B("wa-popup")],Y.prototype,"popup",2);m([f()],Y.prototype,"placement",2);m([f({type:Boolean,reflect:!0})],Y.prototype,"disabled",2);m([f({type:Number})],Y.prototype,"distance",2);m([f({type:Boolean,reflect:!0})],Y.prototype,"open",2);m([f({type:Number})],Y.prototype,"skidding",2);m([f({attribute:"show-delay",type:Number})],Y.prototype,"showDelay",2);m([f({attribute:"hide-delay",type:Number})],Y.prototype,"hideDelay",2);m([f()],Y.prototype,"trigger",2);m([f({attribute:"without-arrow",type:Boolean,reflect:!0})],Y.prototype,"withoutArrow",2);m([f()],Y.prototype,"for",2);m([D()],Y.prototype,"anchor",2);m([ot("open",{waitUntilFirstUpdate:!0})],Y.prototype,"handleOpenChange",1);m([ot("for")],Y.prototype,"handleForChange",1);m([ot(["distance","placement","skidding"])],Y.prototype,"handleOptionsChange",1);m([ot("disabled")],Y.prototype,"handleDisabledChange",1);Y=m([T("wa-tooltip")],Y);const i0='input, textarea, wa-input, wa-textarea, [contenteditable="true"]';function n0(){return navigator.standalone===!0&&navigator.maxTouchPoints>0?Math.max(innerHeight,outerHeight):innerHeight}function o0(){const t=document.documentElement,e=()=>{if(visualViewport&&visualViewport.scale!==1)return;t.style.setProperty("--ms-app-height",`${n0()}px`),(scrollX!==0||scrollY!==0)&&!document.activeElement?.closest(i0)&&scrollTo(0,0)};e(),addEventListener("resize",e),addEventListener("scroll",e),addEventListener("focusout",()=>setTimeout(e))}const a0=["library","radio","youtube","playlist"],hu="/auth/dropbox/",l0="/auth/dropbox",hr="/library",st={radio:"/radio",youtube:"/youtube",playlists:"/playlists",player:"/player",add:"/add",settings:"/settings"},zn=`${st.add}/radio/find`,c0=["countries","genres","languages"],pu=["country","genre","language"];function Ui(){const[t]=location.hash.slice(1).split("?");return t.startsWith("/")?t:"/"}function fu(){const t=location.hash.slice(1),e=t.indexOf("?");return new URLSearchParams(e===-1?"":t.slice(e+1))}function Rt(t){return`#${t}`}function mu(t){return t.startsWith("#")?t.slice(1):t}function xa(t){const e=t.replace(/\/+$/,"");switch(e){case l0:return{page:"auth-callback"};case st.player:return{page:"player"};case st.settings:return{page:"settings"};case st.playlists:return{page:"playlists"};case st.youtube:return{page:"youtube"};case st.radio:return{page:"radio"}}const r=v0(e.split("/").slice(1));if(!r)return;const[s,...i]=r;switch(s){case"playlists":return i.length===1?{page:"playlists",playlistId:i[0]}:void 0;case"add":{const n=u0(i);return n&&{page:"add",add:n}}case"library":return d0(i);default:return}}function d0([t,...e]){switch(t){case void 0:return{page:"library"};case"dropbox":return{page:"library",source:"dropbox",folder:e};default:return}}function u0(t){if(t.length===0)return{view:"home"};const[e,...r]=t;if(r.length===0)return a0.includes(e)?{view:"home",section:e}:void 0;const[s,...i]=r;return e==="radio"&&s==="find"?h0(i):void 0}function h0(t){if(t.length===0)return{view:"find"};if(t.length===1)return c0.includes(t[0])?{view:"list",list:t[0]}:void 0;const e=p0(t);return e&&{view:"stations",filter:e}}function p0(t){if(t.length%2!==0)return;const e={};for(let r=0;r<t.length;r+=2){const s=pu.find(n=>n===t[r]),i=t[r+1];if(!s||e[s]!==void 0||!i||s==="country"&&!/^[A-Z]{2}$/.test(i))return;e[s]=i}return e}function Be(t){return`${hr}/dropbox${t.map(e=>`/${encodeURIComponent(e)}`).join("")}`}function go(){return st.radio}function Hi(t){return t===void 0?st.add:`${st.add}/${t}`}function Te(t){switch(t.view){case"find":return zn;case"list":return`${zn}/${t.list}`;case"stations":{const{filter:e}=t,r=pu.flatMap(s=>{const i=e[s];return i?[`/${s}/${encodeURIComponent(i)}`]:[]});return`${zn}${r.join("")}`}}}function vo(){return st.youtube}function wo(){return st.settings}function Re(t){return t===void 0?st.playlists:`${st.playlists}/${encodeURIComponent(t)}`}function f0(t,e){if(!(t.page!=="library"||e.page!=="library"||t.source!=="dropbox"||e.source!=="dropbox")&&e.folder.length!==t.folder.length)return e.folder.length>t.folder.length?"dive":"back"}function m0(t,e){return t.page==="player"!=(e.page==="player")}function Yr(t,e=hr){return t==="library"?e:st[t]}function g0(t,e){const r=t.replace(/\/+$/,"")||"/";return(r==="/"||r===hr)&&e.fresh&&e.picksUp?st.player:void 0}function v0(t){try{return t.filter(Boolean).map(decodeURIComponent)}catch(e){if(e instanceof URIError)return;throw e}}function w0(t,e){if(e===void 0)return t;switch(t.page){case"radio":case"youtube":return{...t,reveal:e};case"playlists":return t.playlistId===void 0?{...t,reveal:e}:t;default:return t}}function j(t,e={}){const r=Sr(),s={};e.dive&&(s.dive=!0),e.reveal!==void 0&&(s.reveal=e.reveal),r&&e.replace&&(s.overlay=!0),e.replace||r?history.replaceState(s,"",Rt(t)):history.pushState(s,"",Rt(t)),window.dispatchEvent(new PopStateEvent("popstate"))}function kr(t,e){const r={replace:!0,reveal:e};if(!Sr()){j(t,r);return}window.addEventListener("popstate",()=>j(t,r),{once:!0}),history.back()}function y0(){if(Sr())return;const t={overlay:!0};history.pushState(t,"",location.href)}function Sr(){return history.state?.overlay===!0}function b0(){const t=xa(Ui());return t?.page==="add"&&t.add.view==="home"&&!Sr()}function _0(){const t=history.state;if(typeof t?.reveal!="string")return;const{reveal:e,...r}=t;return history.replaceState(r,"",location.href),e}function gu(){return history.state?.dive===!0}function Ca(t){gu()?history.back():j(t,{replace:!0})}function Q(t){return`Minified Redux error #${t}; visit https://redux.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}var x0=typeof Symbol=="function"&&Symbol.observable||"@@observable",Yl=x0,In=()=>Math.random().toString(36).substring(7).split("").join("."),C0={INIT:`@@redux/INIT${In()}`,REPLACE:`@@redux/REPLACE${In()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${In()}`},oi=C0;function $a(t){if(typeof t!="object"||t===null)return!1;let e=t;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(t)===e||Object.getPrototypeOf(t)===null}function vu(t,e,r){if(typeof t!="function")throw new Error(Q(2));if(typeof e=="function"&&typeof r=="function"||typeof r=="function"&&typeof arguments[3]=="function")throw new Error(Q(0));if(typeof e=="function"&&typeof r>"u"&&(r=e,e=void 0),typeof r<"u"){if(typeof r!="function")throw new Error(Q(1));return r(vu)(t,e)}let s=t,i=e,n=new Map,o=n,a=0,l=!1;function d(){o===n&&(o=new Map,n.forEach((b,_)=>{o.set(_,b)}))}function h(){if(l)throw new Error(Q(3));return i}function u(b){if(typeof b!="function")throw new Error(Q(4));if(l)throw new Error(Q(5));let _=!0;d();const S=a++;return o.set(S,b),function(){if(_){if(l)throw new Error(Q(6));_=!1,d(),o.delete(S),n=null}}}function v(b){if(!$a(b))throw new Error(Q(7));if(typeof b.type>"u")throw new Error(Q(8));if(typeof b.type!="string")throw new Error(Q(17));if(l)throw new Error(Q(9));try{l=!0,i=s(i,b)}finally{l=!1}return(n=o).forEach(S=>{S()}),b}function p(b){if(typeof b!="function")throw new Error(Q(10));s=b,v({type:oi.REPLACE})}function g(){const b=u;return{subscribe(_){if(typeof _!="object"||_===null)throw new Error(Q(11));function S(){const $=_;$.next&&$.next(h())}return S(),{unsubscribe:b(S)}},[Yl](){return this}}}return v({type:oi.INIT}),{dispatch:v,subscribe:u,getState:h,replaceReducer:p,[Yl]:g}}function $0(t){Object.keys(t).forEach(e=>{const r=t[e];if(typeof r(void 0,{type:oi.INIT})>"u")throw new Error(Q(12));if(typeof r(void 0,{type:oi.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Q(13))})}function k0(t){const e=Object.keys(t),r={};for(let n=0;n<e.length;n++){const o=e[n];typeof t[o]=="function"&&(r[o]=t[o])}const s=Object.keys(r);let i;try{$0(r)}catch(n){i=n}return function(o={},a){if(i)throw i;let l=!1;const d={};for(let h=0;h<s.length;h++){const u=s[h],v=r[u],p=o[u],g=v(p,a);if(typeof g>"u")throw a&&a.type,new Error(Q(14));d[u]=g,l=l||g!==p}return l=l||s.length!==Object.keys(o).length,l?d:o}}function ai(...t){return t.length===0?e=>e:t.length===1?t[0]:t.reduce((e,r)=>(...s)=>e(r(...s)))}function S0(...t){return e=>(r,s)=>{const i=e(r,s);let n=()=>{throw new Error(Q(15))};const o={getState:i.getState,dispatch:(l,...d)=>n(l,...d)},a=t.map(l=>l(o));return n=ai(...a)(i.dispatch),{...i,dispatch:n}}}function ka(t){return $a(t)&&"type"in t&&typeof t.type=="string"}var wu=Symbol.for("immer-nothing"),Kl=Symbol.for("immer-draftable"),it=Symbol.for("immer-state");function Ct(t,...e){throw new Error(`[Immer] minified error nr: ${t}. Full error at: https://bit.ly/3cXEKWf`)}var ht=Object,pr=ht.getPrototypeOf,li="constructor",qi="prototype",yo="configurable",ci="enumerable",Hs="writable",Zr="value",bt=t=>!!t&&!!t[it];function kt(t){return t?yu(t)||Ki(t)||!!t[Kl]||!!t[li]?.[Kl]||Wi(t)||Xi(t):!1}var L0=ht[qi][li].toString(),Wl=new WeakMap;function yu(t){if(!t||!Sa(t))return!1;const e=pr(t);if(e===null||e===ht[qi])return!0;const r=ht.hasOwnProperty.call(e,li)&&e[li];if(r===Object)return!0;if(!Qe(r))return!1;let s=Wl.get(r);return s===void 0&&(s=Function.toString.call(r),Wl.set(r,s)),s===L0}function Yi(t,e,r=!0){ms(t)===0?(r?Reflect.ownKeys(t):ht.keys(t)).forEach(i=>{e(i,t[i],t)}):t.forEach((s,i)=>e(i,s,t))}function ms(t){const e=t[it];return e?e.type_:Ki(t)?1:Wi(t)?2:Xi(t)?3:0}var Xl=(t,e,r=ms(t))=>r===2?t.has(e):ht[qi].hasOwnProperty.call(t,e),bo=(t,e,r=ms(t))=>r===2?t.get(e):t[e],di=(t,e,r,s=ms(t))=>{s===2?t.set(e,r):s===3?t.add(r):t[e]=r};function A0(t,e){return t===e?t!==0||1/t===1/e:t!==t&&e!==e}var Ki=Array.isArray,Wi=t=>t instanceof Map,Xi=t=>t instanceof Set,Sa=t=>typeof t=="object",Qe=t=>typeof t=="function",Fn=t=>typeof t=="boolean";function E0(t){const e=+t;return Number.isInteger(e)&&String(e)===t}var Ut=t=>t.copy_||t.base_,La=t=>t.modified_?t.copy_:t.base_;function _o(t,e){if(Wi(t))return new Map(t);if(Xi(t))return new Set(t);if(Ki(t))return Array[qi].slice.call(t);const r=yu(t);if(e===!0||e==="class_only"&&!r){const s=ht.getOwnPropertyDescriptors(t);delete s[it];let i=Reflect.ownKeys(s);for(let n=0;n<i.length;n++){const o=i[n],a=s[o];a[Hs]===!1&&(a[Hs]=!0,a[yo]=!0),(a.get||a.set)&&(s[o]={[yo]:!0,[Hs]:!0,[ci]:a[ci],[Zr]:t[o]})}return ht.create(pr(t),s)}else{const s=pr(t);if(s!==null&&r)return{...t};const i=ht.create(s);return ht.assign(i,t)}}function Aa(t,e=!1){return Gi(t)||bt(t)||!kt(t)||(ms(t)>1&&ht.defineProperties(t,{set:As,add:As,clear:As,delete:As}),ht.freeze(t),e&&Yi(t,(r,s)=>{Aa(s,!0)},!1)),t}function T0(){Ct(2)}var As={[Zr]:T0};function Gi(t){return t===null||!Sa(t)?!0:ht.isFrozen(t)}var ui="MapSet",xo="Patches",Gl="ArrayMethods",bu={};function Ne(t){const e=bu[t];return e||Ct(0,t),e}var Jl=t=>!!bu[t],Qr,_u=()=>Qr,R0=(t,e)=>({drafts_:[],parent_:t,immer_:e,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:Jl(ui)?Ne(ui):void 0,arrayMethodsPlugin_:Jl(Gl)?Ne(Gl):void 0});function Zl(t,e){e&&(t.patchPlugin_=Ne(xo),t.patches_=[],t.inversePatches_=[],t.patchListener_=e)}function Co(t){$o(t),t.drafts_.forEach(P0),t.drafts_=null}function $o(t){t===Qr&&(Qr=t.parent_)}var Ql=t=>Qr=R0(Qr,t);function P0(t){const e=t[it];e.type_===0||e.type_===1?e.revoke_():e.revoked_=!0}function tc(t,e){e.unfinalizedDrafts_=e.drafts_.length;const r=e.drafts_[0];if(t!==void 0&&t!==r){r[it].modified_&&(Co(e),Ct(4)),kt(t)&&(t=ec(e,t));const{patchPlugin_:i}=e;i&&i.generateReplacementPatches_(r[it].base_,t,e)}else t=ec(e,r);return M0(e,t,!0),Co(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),t!==wu?t:void 0}function ec(t,e){if(Gi(e))return e;const r=e[it];if(!r)return hi(e,t.handledSet_,t);if(!Ji(r,t))return e;if(!r.modified_)return r.base_;if(!r.finalized_){const{callbacks_:s}=r;if(s)for(;s.length>0;)s.pop()(t);$u(r,t)}return r.copy_}function M0(t,e,r=!1){!t.parent_&&t.immer_.autoFreeze_&&t.canAutoFreeze_&&Aa(e,r)}function xu(t){t.finalized_=!0,t.scope_.unfinalizedDrafts_--}var Ji=(t,e)=>t.scope_===e,O0=[];function Cu(t,e,r,s){const i=Ut(t),n=t.type_;if(s!==void 0&&bo(i,s,n)===e){di(i,s,r,n);return}if(!t.draftLocations_){const a=t.draftLocations_=new Map;Yi(i,(l,d)=>{if(bt(d)){const h=a.get(d)||[];h.push(l),a.set(d,h)}})}const o=t.draftLocations_.get(e)??O0;for(const a of o)di(i,a,r,n)}function z0(t,e,r){t.callbacks_.push(function(i){const n=e;if(!n||!Ji(n,i))return;i.mapSetPlugin_?.fixSetContents(n);const o=La(n);Cu(t,n.draft_??n,o,r),$u(n,i)})}function $u(t,e){if(t.modified_&&!t.finalized_&&(t.type_===3||t.type_===1&&t.allIndicesReassigned_||(t.assigned_?.size??0)>0)){const{patchPlugin_:s}=e;if(s){const i=s.getPath(t);i&&s.generatePatches_(t,i,e)}xu(t)}}function I0(t,e,r){const{scope_:s}=t;if(bt(r)){const i=r[it];Ji(i,s)&&i.callbacks_.push(function(){qs(t);const o=La(i);Cu(t,r,o,e)})}else kt(r)&&t.callbacks_.push(function(){const n=Ut(t);t.type_===3?n.has(r)&&hi(r,s.handledSet_,s):bo(n,e,t.type_)===r&&s.drafts_.length>1&&(t.assigned_.get(e)??!1)===!0&&t.copy_&&hi(bo(t.copy_,e,t.type_),s.handledSet_,s)})}function hi(t,e,r){return!r.immer_.autoFreeze_&&r.unfinalizedDrafts_<1||bt(t)||e.has(t)||!kt(t)||Gi(t)||(e.add(t),Yi(t,(s,i)=>{if(bt(i)){const n=i[it];if(Ji(n,r)){const o=La(n);di(t,s,o,t.type_),xu(n)}}else kt(i)&&hi(i,e,r)})),t}function F0(t,e){const r=Ki(t),s={type_:r?1:0,scope_:e?e.scope_:_u(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:t,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0};let i=s,n=pi;r&&(i=[s],n=ts);const{revoke:o,proxy:a}=Proxy.revocable(i,n);return s.draft_=a,s.revoke_=o,[a,s]}var pi={get(t,e){if(e===it)return t;let r=t.scope_.arrayMethodsPlugin_;const s=t.type_===1&&typeof e=="string";if(s&&r?.isArrayOperationMethod(e))return r.createMethodInterceptor(t,e);const i=Ut(t);if(!Xl(i,e,t.type_))return D0(t,i,e);const n=i[e];if(t.finalized_||!kt(n)||s&&t.operationMethod&&r?.isMutatingArrayMethod(t.operationMethod)&&E0(e))return n;if(n===Dn(t.base_,e)){qs(t);const o=t.type_===1?+e:e,a=So(t.scope_,n,t,o);return t.copy_[o]=a}return n},has(t,e){return e in Ut(t)},ownKeys(t){return Reflect.ownKeys(Ut(t))},set(t,e,r){const s=ku(Ut(t),e);if(s?.set)return s.set.call(t.draft_,r),!0;if(!t.modified_){const i=Dn(Ut(t),e),n=i?.[it];if(n&&n.base_===r)return t.copy_[e]=r,t.assigned_.set(e,!1),!0;if(A0(r,i)&&(r!==void 0||Xl(t.base_,e,t.type_)))return!0;qs(t),ko(t)}return t.copy_[e]===r&&(r!==void 0||e in t.copy_)||Number.isNaN(r)&&Number.isNaN(t.copy_[e])||(t.copy_[e]=r,t.assigned_.set(e,!0),I0(t,e,r)),!0},deleteProperty(t,e){return qs(t),Dn(t.base_,e)!==void 0||e in t.base_?(t.assigned_.set(e,!1),ko(t)):t.assigned_.delete(e),t.copy_&&delete t.copy_[e],!0},getOwnPropertyDescriptor(t,e){const r=Ut(t),s=Reflect.getOwnPropertyDescriptor(r,e);return s&&{[Hs]:!0,[yo]:t.type_!==1||e!=="length",[ci]:s[ci],[Zr]:r[e]}},defineProperty(){Ct(11)},getPrototypeOf(t){return pr(t.base_)},setPrototypeOf(){Ct(12)}},ts={};for(let t in pi){let e=pi[t];ts[t]=function(){const r=arguments;return r[0]=r[0][0],e.apply(this,r)}}ts.deleteProperty=function(t,e){return ts.set.call(this,t,e,void 0)};ts.set=function(t,e,r){return pi.set.call(this,t[0],e,r,t[0])};function Dn(t,e){const r=t[it];return(r?Ut(r):t)[e]}function D0(t,e,r){const s=ku(e,r);return s?Zr in s?s[Zr]:s.get?.call(t.draft_):void 0}function ku(t,e){if(!(e in t))return;let r=pr(t);for(;r;){const s=Object.getOwnPropertyDescriptor(r,e);if(s)return s;r=pr(r)}}function ko(t){t.modified_||(t.modified_=!0,t.parent_&&ko(t.parent_))}function qs(t){t.copy_||(t.assigned_=new Map,t.copy_=_o(t.base_,t.scope_.immer_.useStrictShallowCopy_))}var B0=class{constructor(t){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,r,s)=>{if(Qe(e)&&!Qe(r)){const n=r;r=e;const o=this;return function(l=n,...d){return o.produce(l,h=>r.call(this,h,...d))}}Qe(r)||Ct(6),s!==void 0&&!Qe(s)&&Ct(7);let i;if(kt(e)){const n=Ql(this),o=So(n,e,void 0);let a=!0;try{i=r(o),a=!1}finally{a?Co(n):$o(n)}return Zl(n,s),tc(i,n)}else if(!e||!Sa(e)){if(i=r(e),i===void 0&&(i=e),i===wu&&(i=void 0),this.autoFreeze_&&Aa(i,!0),s){const n=[],o=[];Ne(xo).generateReplacementPatches_(e,i,{patches_:n,inversePatches_:o}),s(n,o)}return i}else Ct(1,e)},this.produceWithPatches=(e,r)=>{if(Qe(e))return(o,...a)=>this.produceWithPatches(o,l=>e(l,...a));let s,i;return[this.produce(e,r,(o,a)=>{s=o,i=a}),s,i]},Fn(t?.autoFreeze)&&this.setAutoFreeze(t.autoFreeze),Fn(t?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(t.useStrictShallowCopy),Fn(t?.useStrictIteration)&&this.setUseStrictIteration(t.useStrictIteration)}createDraft(t){kt(t)||Ct(8),bt(t)&&(t=Ea(t));const e=Ql(this),r=So(e,t,void 0);return r[it].isManual_=!0,$o(e),r}finishDraft(t,e){const r=t&&t[it];(!r||!r.isManual_)&&Ct(9);const{scope_:s}=r;return Zl(s,e),tc(void 0,s)}setAutoFreeze(t){this.autoFreeze_=t}setUseStrictShallowCopy(t){this.useStrictShallowCopy_=t}setUseStrictIteration(t){this.useStrictIteration_=t}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(t,e){let r;for(r=e.length-1;r>=0;r--){const i=e[r];if(i.path.length===0&&i.op==="replace"){t=i.value;break}}r>-1&&(e=e.slice(r+1));const s=Ne(xo).applyPatches_;return bt(t)?s(t,e):this.produce(t,i=>s(i,e))}};function So(t,e,r,s){const[i,n]=Wi(e)?Ne(ui).proxyMap_(e,r):Xi(e)?Ne(ui).proxySet_(e,r):F0(e,r);return(r?.scope_??_u()).drafts_.push(i),n.callbacks_=r?.callbacks_??[],n.key_=s,r&&s!==void 0?z0(r,n,s):n.callbacks_.push(function(l){l.mapSetPlugin_?.fixSetContents(n);const{patchPlugin_:d}=l;n.modified_&&d&&d.generatePatches_(n,[],l)}),i}function Ea(t){return bt(t)||Ct(10,t),Su(t)}function Su(t){if(!kt(t)||Gi(t))return t;const e=t[it];let r,s=!0;if(e){if(!e.modified_)return e.base_;e.finalized_=!0,r=_o(t,e.scope_.immer_.useStrictShallowCopy_),s=e.scope_.immer_.shouldUseStrictIteration()}else r=_o(t,!0);return Yi(r,(i,n)=>{di(r,i,Su(n))},s),e&&(e.finalized_=!1),r}var N0=new B0,Ta=N0.produce;function V0(t,e=`expected a function, instead received ${typeof t}`){if(typeof t!="function")throw new TypeError(e)}function j0(t,e=`expected an object, instead received ${typeof t}`){if(typeof t!="object")throw new TypeError(e)}function U0(t,e="expected all items to be functions, instead received the following types: "){if(!t.every(r=>typeof r=="function")){const r=t.map(s=>typeof s=="function"?`function ${s.name||"unnamed"}()`:typeof s).join(", ");throw new TypeError(`${e}[${r}]`)}}var rc=t=>Array.isArray(t)?t:[t];function H0(t){const e=Array.isArray(t[0])?t[0]:t;return U0(e,"createSelector expects all input-selectors to be functions, but received the following types: "),e}function q0(t,e){const r=[],{length:s}=t;for(let i=0;i<s;i++)r.push(t[i].apply(null,e));return r}var Y0=class{constructor(t){this.value=t}deref(){return this.value}},K0=typeof WeakRef<"u"?WeakRef:Y0,W0=0,sc=1;function Es(){return{s:W0,v:void 0,o:null,p:null}}function Ra(t,e={}){let r=Es();const{resultEqualityCheck:s}=e;let i,n=0;function o(){let a=r;const{length:l}=arguments;for(let u=0,v=l;u<v;u++){const p=arguments[u];if(typeof p=="function"||typeof p=="object"&&p!==null){let g=a.o;g===null&&(a.o=g=new WeakMap);const y=g.get(p);y===void 0?(a=Es(),g.set(p,a)):a=y}else{let g=a.p;g===null&&(a.p=g=new Map);const y=g.get(p);y===void 0?(a=Es(),g.set(p,a)):a=y}}const d=a;let h;if(a.s===sc)h=a.v;else if(h=t.apply(null,arguments),n++,s){const u=i?.deref?.()??i;u!=null&&s(u,h)&&(h=u,n!==0&&n--),i=typeof h=="object"&&h!==null||typeof h=="function"?new K0(h):h}return d.s=sc,d.v=h,h}return o.clearCache=()=>{r=Es(),o.resetResultsCount()},o.resultsCount=()=>n,o.resetResultsCount=()=>{n=0},o}function Lu(t,...e){const r=typeof t=="function"?{memoize:t,memoizeOptions:e}:t,s=(...i)=>{let n=0,o=0,a,l={},d=i.pop();typeof d=="object"&&(l=d,d=i.pop()),V0(d,`createSelector expects an output function after the inputs, but received: [${typeof d}]`);const h={...r,...l},{memoize:u,memoizeOptions:v=[],argsMemoize:p=Ra,argsMemoizeOptions:g=[]}=h,y=rc(v),b=rc(g),_=H0(i),S=u(function(){return n++,d.apply(null,arguments)},...y),C=p(function(){o++;const L=q0(_,arguments);return a=S.apply(null,L),a},...b);return Object.assign(C,{resultFunc:d,memoizedResultFunc:S,dependencies:_,dependencyRecomputations:()=>o,resetDependencyRecomputations:()=>{o=0},lastResult:()=>a,recomputations:()=>n,resetRecomputations:()=>{n=0},memoize:u,argsMemoize:p})};return Object.assign(s,{withTypes:()=>s}),s}var H=Lu(Ra),X0=Object.assign((t,e=H)=>{j0(t,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof t}`);const r=Object.keys(t),s=r.map(n=>t[n]);return e(s,(...n)=>n.reduce((o,a,l)=>(o[r[l]]=a,o),{}))},{withTypes:()=>X0});function Au(t){return({dispatch:r,getState:s})=>i=>n=>typeof n=="function"?n(r,s,t):i(n)}var G0=Au(),J0=Au,Z0=(...t)=>{const e=Lu(...t),r=Object.assign((...s)=>{const i=e(...s),n=(o,...a)=>i(bt(o)?Ea(o):o,...a);return Object.assign(n,i),n},{withTypes:()=>r});return r},Q0=Z0(Ra),tg=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?ai:ai.apply(null,arguments)},eg=t=>t&&typeof t.match=="function";function Pt(t,e){function r(...s){if(e){let i=e(...s);if(!i)throw new Error(pt(0));return{type:t,payload:i.payload,..."meta"in i&&{meta:i.meta},..."error"in i&&{error:i.error}}}return{type:t,payload:s[0]}}return r.toString=()=>`${t}`,r.type=t,r.match=s=>ka(s)&&s.type===t,r}function rg(t){return ka(t)&&Object.keys(t).every(sg)}function sg(t){return["type","payload","error","meta"].indexOf(t)>-1}var Eu=class Hr extends Array{constructor(...e){super(...e),Object.setPrototypeOf(this,Hr.prototype)}static get[Symbol.species](){return Hr}concat(...e){return super.concat.apply(this,e)}prepend(...e){return e.length===1&&Array.isArray(e[0])?new Hr(...e[0].concat(this)):new Hr(...e.concat(this))}};function ic(t){return kt(t)?Ta(t,()=>{}):t}function Ts(t,e,r){return t.has(e)?t.get(e):t.set(e,r(e)).get(e)}function ig(t){return typeof t=="boolean"}var ng=()=>function(e){const{thunk:r=!0,immutableCheck:s=!0,serializableCheck:i=!0,actionCreatorCheck:n=!0}=e??{};let o=new Eu;return r&&(ig(r)?o.push(G0):o.push(J0(r.extraArgument))),o},og="RTK_autoBatch",nc=t=>e=>{setTimeout(e,t)},ag=(t={type:"raf"})=>e=>(...r)=>{const s=e(...r);let i=!0,n=!1,o=!1;const a=new Set,l=t.type==="tick"?queueMicrotask:t.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:nc(10):t.type==="callback"?t.queueNotification:nc(t.timeout),d=()=>{o=!1,n&&(n=!1,a.forEach(h=>h()))};return Object.assign({},s,{subscribe(h){const u=()=>i&&h(),v=s.subscribe(u);return a.add(h),()=>{v(),a.delete(h)}},dispatch(h){try{return i=!h?.meta?.[og],n=!i,n&&(o||(o=!0,l(d))),s.dispatch(h)}finally{i=!0}}})},lg=t=>function(r){const{autoBatch:s=!0}=r??{};let i=new Eu(t);return s&&i.push(ag(typeof s=="object"?s:void 0)),i};function cg(t){const e=ng(),{reducer:r=void 0,middleware:s,devTools:i=!0,preloadedState:n=void 0,enhancers:o=void 0}=t||{};let a;if(typeof r=="function")a=r;else if($a(r))a=k0(r);else throw new Error(pt(1));let l;typeof s=="function"?l=s(e):l=e();let d=ai;i&&(d=tg({trace:!1,...typeof i=="object"&&i}));const h=S0(...l),u=lg(h);let v=typeof o=="function"?o(u):u();const p=d(...v);return vu(a,n,p)}function Tu(t){const e={},r=[];let s;const i={addCase(n,o){const a=typeof n=="string"?n:n.type;if(!a)throw new Error(pt(28));if(a in e)throw new Error(pt(29));return e[a]=o,i},addAsyncThunk(n,o){return o.pending&&(e[n.pending.type]=o.pending),o.rejected&&(e[n.rejected.type]=o.rejected),o.fulfilled&&(e[n.fulfilled.type]=o.fulfilled),o.settled&&r.push({matcher:n.settled,reducer:o.settled}),i},addMatcher(n,o){return r.push({matcher:n,reducer:o}),i},addDefaultCase(n){return s=n,i}};return t(i),[e,r,s]}function dg(t){return typeof t=="function"}function ug(t,e){let[r,s,i]=Tu(e),n;if(dg(t))n=()=>ic(t());else{const a=ic(t);n=()=>a}function o(a=n(),l){let d=[r[l.type],...s.filter(({matcher:h})=>h(l)).map(({reducer:h})=>h)];return d.filter(h=>!!h).length===0&&(d=[i]),d.reduce((h,u)=>{if(u)if(bt(h)){const p=u(h,l);return p===void 0?h:p}else{if(kt(h))return Ta(h,v=>u(v,l));{const v=u(h,l);if(v===void 0){if(h===null)return h;throw Error("A case reducer on a non-draftable value must not return undefined")}return v}}return h},a)}return o.getInitialState=n,o}var hg=(t,e)=>eg(t)?t.match(e):t(e);function wt(...t){return e=>t.some(r=>hg(r,e))}var pg="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",Zi=(t=21)=>{let e="",r=t;for(;r--;)e+=pg[Math.random()*64|0];return e},fg=["name","message","stack","code"],Bn=class{constructor(t,e){this.payload=t,this.meta=e}_type},oc=class{constructor(t,e){this.payload=t,this.meta=e}_type},mg=t=>{if(typeof t=="object"&&t!==null){const e={};for(const r of fg)typeof t[r]=="string"&&(e[r]=t[r]);return e}return{message:String(t)}},ac="External signal was aborted",U=(()=>{function t(e,r,s){const i=Pt(e+"/fulfilled",(l,d,h,u)=>({payload:l,meta:{...u||{},arg:h,requestId:d,requestStatus:"fulfilled"}})),n=Pt(e+"/pending",(l,d,h)=>({payload:void 0,meta:{...h||{},arg:d,requestId:l,requestStatus:"pending"}})),o=Pt(e+"/rejected",(l,d,h,u,v)=>({payload:u,error:(s&&s.serializeError||mg)(l||"Rejected"),meta:{...v||{},arg:h,requestId:d,rejectedWithValue:!!u,requestStatus:"rejected",aborted:l?.name==="AbortError",condition:l?.name==="ConditionError"}}));function a(l,{signal:d}={}){return(h,u,v)=>{const p=s?.idGenerator?s.idGenerator(l):Zi(),g=new AbortController;let y,b;function _(C){b=C,g.abort()}d&&(d.aborted?_(ac):d.addEventListener("abort",()=>_(ac),{once:!0}));const S=(async function(){let C;try{let L=s?.condition?.(l,{getState:u,extra:v});if(vg(L)&&(L=await L),L===!1||g.signal.aborted)throw{name:"ConditionError",message:"Aborted due to condition callback returning false."};const R=new Promise((A,M)=>{y=()=>{M({name:"AbortError",message:b||"Aborted"})},g.signal.addEventListener("abort",y,{once:!0})});h(n(p,l,s?.getPendingMeta?.({requestId:p,arg:l},{getState:u,extra:v}))),C=await Promise.race([R,Promise.resolve(r(l,{dispatch:h,getState:u,extra:v,requestId:p,signal:g.signal,abort:_,rejectWithValue:(A,M)=>new Bn(A,M),fulfillWithValue:(A,M)=>new oc(A,M)})).then(A=>{if(A instanceof Bn)throw A;return A instanceof oc?i(A.payload,p,l,A.meta):i(A,p,l)})])}catch(L){C=L instanceof Bn?o(null,p,l,L.payload,L.meta):o(L,p,l)}finally{y&&g.signal.removeEventListener("abort",y)}return s&&!s.dispatchConditionRejection&&o.match(C)&&C.meta.condition||h(C),C})();return Object.assign(S,{abort:_,requestId:p,arg:l,unwrap(){return S.then(gg)}})}}return Object.assign(a,{pending:n,rejected:o,fulfilled:i,settled:wt(o,i),typePrefix:e})}return t.withTypes=()=>t,t})();function gg(t){if(t.meta&&t.meta.rejectedWithValue)throw t.payload;if(t.error)throw t.error;return t.payload}function vg(t){return t!==null&&typeof t=="object"&&typeof t.then=="function"}var wg=Symbol.for("rtk-slice-createasyncthunk");function yg(t,e){return`${t}/${e}`}function bg({creators:t}={}){const e=t?.asyncThunk?.[wg];return function(s){const{name:i,reducerPath:n=i}=s;if(!i)throw new Error(pt(11));const o=(typeof s.reducers=="function"?s.reducers(xg()):s.reducers)||{},a=Object.keys(o),l={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},d={addCase(C,$){const L=typeof C=="string"?C:C.type;if(!L)throw new Error(pt(12));if(L in l.sliceCaseReducersByType)throw new Error(pt(13));return l.sliceCaseReducersByType[L]=$,d},addMatcher(C,$){return l.sliceMatchers.push({matcher:C,reducer:$}),d},exposeAction(C,$){return l.actionCreators[C]=$,d},exposeCaseReducer(C,$){return l.sliceCaseReducersByName[C]=$,d}};a.forEach(C=>{const $=o[C],L={reducerName:C,type:yg(i,C),createNotation:typeof s.reducers=="function"};$g($)?Sg(L,$,d,e):Cg(L,$,d)});function h(){const[C={},$=[],L=void 0]=typeof s.extraReducers=="function"?Tu(s.extraReducers):[s.extraReducers],R={...C,...l.sliceCaseReducersByType};return ug(s.initialState,A=>{for(let M in R)A.addCase(M,R[M]);for(let M of l.sliceMatchers)A.addMatcher(M.matcher,M.reducer);for(let M of $)A.addMatcher(M.matcher,M.reducer);L&&A.addDefaultCase(L)})}const u=C=>C,v=new Map,p=new WeakMap;let g;function y(C,$){return g||(g=h()),g(C,$)}function b(){return g||(g=h()),g.getInitialState()}function _(C,$=!1){function L(A){let M=A[C];return typeof M>"u"&&$&&(M=Ts(p,L,b)),M}function R(A=u){const M=Ts(v,$,()=>new WeakMap);return Ts(M,A,()=>{const et={};for(const[K,dt]of Object.entries(s.selectors??{}))et[K]=_g(dt,A,()=>Ts(p,A,b),$);return et})}return{reducerPath:C,getSelectors:R,get selectors(){return R(L)},selectSlice:L}}const S={name:i,reducer:y,actions:l.actionCreators,caseReducers:l.sliceCaseReducersByName,getInitialState:b,..._(n),injectInto(C,{reducerPath:$,...L}={}){const R=$??n;return C.inject({reducerPath:R,reducer:y},L),{...S,..._(R,!0)}}};return S}}function _g(t,e,r,s){function i(n,...o){let a=e(n);return typeof a>"u"&&s&&(a=r()),t(a,...o)}return i.unwrapped=t,i}var gt=bg();function xg(){function t(e,r){return{_reducerDefinitionType:"asyncThunk",payloadCreator:e,...r}}return t.withTypes=()=>t,{reducer(e){return Object.assign({[e.name](...r){return e(...r)}}[e.name],{_reducerDefinitionType:"reducer"})},preparedReducer(e,r){return{_reducerDefinitionType:"reducerWithPrepare",prepare:e,reducer:r}},asyncThunk:t}}function Cg({type:t,reducerName:e,createNotation:r},s,i){let n,o;if("reducer"in s){if(r&&!kg(s))throw new Error(pt(17));n=s.reducer,o=s.prepare}else n=s;i.addCase(t,n).exposeCaseReducer(e,n).exposeAction(e,o?Pt(t,o):Pt(t))}function $g(t){return t._reducerDefinitionType==="asyncThunk"}function kg(t){return t._reducerDefinitionType==="reducerWithPrepare"}function Sg({type:t,reducerName:e},r,s,i){if(!i)throw new Error(pt(18));const{payloadCreator:n,fulfilled:o,pending:a,rejected:l,settled:d,options:h}=r,u=i(t,n,h);s.exposeAction(e,u),o&&s.addCase(u.fulfilled,o),a&&s.addCase(u.pending,a),l&&s.addCase(u.rejected,l),d&&s.addMatcher(u.settled,d),s.exposeCaseReducer(e,{fulfilled:o||Rs,pending:a||Rs,rejected:l||Rs,settled:d||Rs})}function Rs(){}function Lg(){return{ids:[],entities:{}}}function Ag(t){function e(r={},s){const i=Object.assign(Lg(),r);return s?t.setAll(i,s):i}return{getInitialState:e}}function Eg(){function t(e,r={}){const{createSelector:s=Q0}=r,i=u=>u.ids,n=u=>u.entities,o=s(i,n,(u,v)=>u.map(p=>v[p])),a=(u,v)=>v,l=(u,v)=>u[v],d=s(i,u=>u.length);if(!e)return{selectIds:i,selectEntities:n,selectAll:o,selectTotal:d,selectById:s(n,a,l)};const h=s(e,n);return{selectIds:s(e,i),selectEntities:h,selectAll:s(e,o),selectTotal:s(e,d),selectById:s(h,a,l)}}return{getSelectors:t}}var Tg=bt;function Rg(t){const e=W((r,s)=>t(s));return function(s){return e(s,void 0)}}function W(t){return function(r,s){function i(o){return rg(o)}const n=o=>{i(s)?t(s.payload,o):t(s,o)};return Tg(r)?(n(r),r):Ta(r,n)}}function er(t,e){return e(t)}function re(t){return Array.isArray(t)||(t=Object.values(t)),t}function Ys(t){return bt(t)?Ea(t):t}function Ru(t,e,r){t=re(t);const s=Ys(r.ids),i=new Set(s),n=[],o=new Set([]),a=[];for(const l of t){const d=er(l,e);i.has(d)||o.has(d)?a.push({id:d,changes:l}):(o.add(d),n.push(l))}return[n,a,s]}function Pu(t){function e(g,y){const b=er(g,t);b in y.entities||(y.ids.push(b),y.entities[b]=g)}function r(g,y){g=re(g);for(const b of g)e(b,y)}function s(g,y){const b=er(g,t);b in y.entities||y.ids.push(b),y.entities[b]=g}function i(g,y){g=re(g);for(const b of g)s(b,y)}function n(g,y){g=re(g),y.ids=[],y.entities={},r(g,y)}function o(g,y){return a([g],y)}function a(g,y){let b=!1;g.forEach(_=>{_ in y.entities&&(delete y.entities[_],b=!0)}),b&&(y.ids=y.ids.filter(_=>_ in y.entities))}function l(g){Object.assign(g,{ids:[],entities:{}})}function d(g,y,b){const _=b.entities[y.id];if(_===void 0)return!1;const S=Object.assign({},_,y.changes),C=er(S,t),$=C!==y.id;return $&&(g[y.id]=C,delete b.entities[y.id]),b.entities[C]=S,$}function h(g,y){return u([g],y)}function u(g,y){const b={},_={};g.forEach(C=>{C.id in y.entities&&(_[C.id]={id:C.id,changes:{..._[C.id]?.changes,...C.changes}})}),g=Object.values(_),g.length>0&&g.filter($=>d(b,$,y)).length>0&&(y.ids=Object.values(y.entities).map($=>er($,t)))}function v(g,y){return p([g],y)}function p(g,y){const[b,_]=Ru(g,t,y);r(b,y),u(_,y)}return{removeAll:Rg(l),addOne:W(e),addMany:W(r),setOne:W(s),setMany:W(i),setAll:W(n),updateOne:W(h),updateMany:W(u),upsertOne:W(v),upsertMany:W(p),removeOne:W(o),removeMany:W(a)}}function Pg(t,e,r){let s=0,i=t.length;for(;s<i;){let n=s+i>>>1;const o=t[n];r(e,o)>=0?s=n+1:i=n}return s}function Mg(t,e,r){const s=Pg(t,e,r);return t.splice(s,0,e),t}function Og(t,e){const{removeOne:r,removeMany:s,removeAll:i}=Pu(t);function n(b,_){return o([b],_)}function o(b,_,S){b=re(b);const C=new Set(S??Ys(_.ids)),$=new Set,L=b.filter(R=>{const A=er(R,t),M=!$.has(A);return M&&$.add(A),!C.has(A)&&M});L.length!==0&&y(_,L)}function a(b,_){return l([b],_)}function l(b,_){let S={};if(b=re(b),b.length!==0){for(const C of b){const $=t(C);S[$]=C,delete _.entities[$]}b=re(S),y(_,b)}}function d(b,_){b=re(b),_.entities={},_.ids=[],o(b,_,[])}function h(b,_){return u([b],_)}function u(b,_){let S=!1,C=!1;for(let $ of b){const L=_.entities[$.id];if(!L)continue;S=!0,Object.assign(L,$.changes);const R=t(L);if($.id!==R){C=!0,delete _.entities[$.id];const A=_.ids.indexOf($.id);_.ids[A]=R,_.entities[R]=L}}S&&y(_,[],S,C)}function v(b,_){return p([b],_)}function p(b,_){const[S,C,$]=Ru(b,t,_);S.length&&o(S,_,$),C.length&&u(C,_)}function g(b,_){if(b.length!==_.length)return!1;for(let S=0;S<b.length;S++)if(b[S]!==_[S])return!1;return!0}const y=(b,_,S,C)=>{const $=Ys(b.entities),L=Ys(b.ids),R=b.entities;let A=L;C&&(A=new Set(L));let M=[];for(const dt of A){const Zt=$[dt];Zt&&M.push(Zt)}const et=M.length===0;for(const dt of _)R[t(dt)]=dt,et||Mg(M,dt,e);et?M=_.slice().sort(e):S&&M.sort(e);const K=M.map(t);g(L,K)||(b.ids=K)};return{removeOne:r,removeMany:s,removeAll:i,addOne:W(n),updateOne:W(h),upsertOne:W(v),setOne:W(a),setMany:W(l),setAll:W(d),addMany:W(o),updateMany:W(u),upsertMany:W(p)}}function zg(t={}){const{selectId:e,sortComparer:r}={sortComparer:!1,selectId:o=>o.id,...t},s=r?Og(e,r):Pu(e),i=Ag(s),n=Eg();return{selectId:e,sortComparer:r,...i,...n,...s}}var Ig="task",Mu="listener",Ou="completed",Pa="cancelled",Fg=`task-${Pa}`,Dg=`task-${Ou}`,Lo=`${Mu}-${Pa}`,Bg=`${Mu}-${Ou}`,Qi=class{constructor(t){this.code=t,this.message=`${Ig} ${Pa} (reason: ${t})`}name="TaskAbortError";message},Ma=(t,e)=>{if(typeof t!="function")throw new TypeError(pt(32))},fi=()=>{},zu=(t,e=fi)=>(t.catch(e),t),Iu=(t,e)=>(t.addEventListener("abort",e,{once:!0}),()=>t.removeEventListener("abort",e)),Pe=t=>{if(t.aborted)throw new Qi(t.reason)};function Fu(t,e){let r=fi;return new Promise((s,i)=>{const n=()=>i(new Qi(t.reason));if(t.aborted){n();return}r=Iu(t,n),e.finally(()=>r()).then(s,i)}).finally(()=>{r=fi})}var Ng=async(t,e)=>{try{return await Promise.resolve(),{status:"ok",value:await t()}}catch(r){return{status:r instanceof Qi?"cancelled":"rejected",error:r}}finally{e?.()}},mi=t=>e=>zu(Fu(t,e).then(r=>(Pe(t),r))),Du=t=>{const e=mi(t);return r=>e(new Promise(s=>setTimeout(s,r)))},{assign:ir}=Object,lc={},tn="listenerMiddleware",Vg=(t,e)=>{const r=s=>Iu(t,()=>s.abort(t.reason));return(s,i)=>{Ma(s);const n=new AbortController;r(n);const o=Ng(async()=>{Pe(t),Pe(n.signal);const a=await s({pause:mi(n.signal),delay:Du(n.signal),signal:n.signal});return Pe(n.signal),a},()=>n.abort(Dg));return i?.autoJoin&&e.push(o.catch(fi)),{result:mi(t)(o),cancel(){n.abort(Fg)}}}},jg=(t,e)=>{const r=async(s,i)=>{Pe(e);let n=()=>{};const a=[new Promise((l,d)=>{let h=t({predicate:s,effect:(u,v)=>{v.unsubscribe(),l([u,v.getState(),v.getOriginalState()])}});n=()=>{h(),d()}})];i!=null&&a.push(new Promise(l=>setTimeout(l,i,null)));try{const l=await Fu(e,Promise.race(a));return Pe(e),l}finally{n()}};return(s,i)=>zu(r(s,i))},Bu=t=>{let{type:e,actionCreator:r,matcher:s,predicate:i,effect:n}=t;if(e)i=Pt(e).match;else if(r)e=r.type,i=r.match;else if(s)i=s;else if(!i)throw new Error(pt(21));return Ma(n),{predicate:i,type:e,effect:n}},Nu=ir(t=>{const{type:e,predicate:r,effect:s}=Bu(t);return{id:Zi(),effect:s,type:e,predicate:r,pending:new Set,unsubscribe:()=>{throw new Error(pt(22))}}},{withTypes:()=>Nu}),cc=(t,e)=>{const{type:r,effect:s,predicate:i}=Bu(e);return Array.from(t.values()).find(n=>(typeof r=="string"?n.type===r:n.predicate===i)&&n.effect===s)},Ao=t=>{t.pending.forEach(e=>{e.abort(Lo)})},Ug=(t,e)=>()=>{for(const r of e.keys())Ao(r);t.clear()},dc=(t,e,r)=>{try{t(e,r)}catch(s){setTimeout(()=>{throw s},0)}},Vu=ir(Pt(`${tn}/add`),{withTypes:()=>Vu}),Hg=Pt(`${tn}/removeAll`),ju=ir(Pt(`${tn}/remove`),{withTypes:()=>ju}),qg=(...t)=>{console.error(`${tn}/error`,...t)},Yg=(t={})=>{const e=new Map,r=new Map,s=p=>{const g=r.get(p)??0;r.set(p,g+1)},i=p=>{const g=r.get(p)??1;g===1?r.delete(p):r.set(p,g-1)},{extra:n,onError:o=qg}=t;Ma(o);const a=p=>(p.unsubscribe=()=>e.delete(p.id),e.set(p.id,p),g=>{p.unsubscribe(),g?.cancelActive&&Ao(p)}),l=p=>{const g=cc(e,p)??Nu(p);return a(g)};ir(l,{withTypes:()=>l});const d=p=>{const g=cc(e,p);return g&&(g.unsubscribe(),p.cancelActive&&Ao(g)),!!g};ir(d,{withTypes:()=>d});const h=async(p,g,y,b)=>{const _=new AbortController,S=jg(l,_.signal),C=[];try{p.pending.add(_),s(p),await Promise.resolve(p.effect(g,ir({},y,{getOriginalState:b,condition:($,L)=>S($,L).then(Boolean),take:S,delay:Du(_.signal),pause:mi(_.signal),extra:n,signal:_.signal,fork:Vg(_.signal,C),unsubscribe:p.unsubscribe,subscribe:()=>{e.set(p.id,p)},cancelActiveListeners:()=>{p.pending.forEach(($,L,R)=>{$!==_&&($.abort(Lo),R.delete($))})},cancel:()=>{_.abort(Lo),p.pending.delete(_)},throwIfCancelled:()=>{Pe(_.signal)}})))}catch($){$ instanceof Qi||dc(o,$,{raisedBy:"effect"})}finally{await Promise.all(C),_.abort(Bg),i(p),p.pending.delete(_)}},u=Ug(e,r);return{middleware:p=>g=>y=>{if(!ka(y))return g(y);if(Vu.match(y))return l(y.payload);if(Hg.match(y)){u();return}if(ju.match(y))return d(y.payload);let b=p.getState();const _=()=>{if(b===lc)throw new Error(pt(23));return b};let S;try{if(S=g(y),e.size>0){const C=p.getState(),$=Array.from(e.values());for(const L of $){let R=!1;try{R=L.predicate(y,C,b)}catch(A){R=!1,dc(o,A,{raisedBy:"predicate"})}R&&h(L,y,p,_)}}}finally{b=lc}return S},startListening:l,stopListening:d,clearListeners:u}};function pt(t){return`Minified Redux Toolkit error #${t}; visit https://redux-toolkit.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}class N extends Error{constructor(e,r,s){super(r,s),this.name="ProviderError",this.code=e}}function se(t,e){return t instanceof N&&(e===void 0||t.code===e)}function uc(t,e,r){console[t](`[musicon] ${e}`,...r?[r]:[])}const X={warn(t,e){uc("warn",t,e)},error(t,e){uc("error",t,e)}};async function Uu(t,e,r){const s=r-e;if(s<=0)return await t.body?.cancel(),new Uint8Array;if(t.status===206){const l=new Uint8Array(await t.arrayBuffer());return l.length>s?l.subarray(0,s):l}const i=t.body?.getReader();if(!i)return new Uint8Array(await t.arrayBuffer()).slice(e,r);const n=new Uint8Array(s);let o=e,a=0;for(;a<s;){const{done:l,value:d}=await i.read();if(l)break;let h=d;if(o>0){const v=Math.min(o,h.length);o-=v,h=h.subarray(v)}const u=Math.min(h.length,s-a);n.set(h.subarray(0,u),a),a+=u}return await i.cancel(),a===s?n:n.subarray(0,a)}class Eo extends Error{constructor(){super(...arguments),this.name="DataFileConflictError"}}function Hu(t){let e="";for(const r of t)e+=String.fromCharCode(r);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function qu(t){return Hu(crypto.getRandomValues(new Uint8Array(t)))}function Kg(){return qu(48)}async function Wg(t){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Hu(new Uint8Array(e))}const Xg="https://www.dropbox.com/oauth2/authorize",Gg="https://api.dropboxapi.com/oauth2/token",To="ms.dropbox.pending-authorization";function Jg(t){const e=new URLSearchParams({client_id:t.appKey,response_type:"code",code_challenge:t.codeChallenge,code_challenge_method:"S256",token_access_type:"offline",redirect_uri:t.redirectUri,state:t.state});return`${Xg}?${e}`}async function Zg(t,e){const r={verifier:Kg(),state:qu(16)};return e.setItem(To,JSON.stringify(r)),Jg({...t,codeChallenge:await Wg(r.verifier),state:r.state})}async function Qg(t,e,r,s,i){const n=e1(r),o=t.searchParams,a=o.get("error");if(a==="access_denied")throw new N("access-denied","The user declined access on the Dropbox consent page.");if(a)throw new N("token-exchange-failed",`Dropbox redirected back with error "${a}".`);if(!n||o.get("state")!==n.state)throw new N("state-mismatch","The callback state does not match an authorization started in this tab.");const l=o.get("code");if(!l)throw new N("missing-code","The Dropbox callback carried no authorization code.");const d=await Yu(s,{code:l,grant_type:"authorization_code",code_verifier:n.verifier,client_id:e.appKey,redirect_uri:e.redirectUri});if(!d.ok)throw new N("token-exchange-failed",`The Dropbox code exchange failed with HTTP ${d.status}.`);const h=Ku(await d.json());if(!h.refreshToken)throw new N("token-exchange-failed","Dropbox returned no refresh token; token_access_type=offline was not honoured.");return{accessToken:h.accessToken,accessTokenExpiresAt:i()+h.expiresInSeconds*1e3,refreshToken:h.refreshToken}}async function t1(t,e,r,s){const i=await Yu(r,{grant_type:"refresh_token",refresh_token:t.refreshToken,client_id:e});if(!i.ok){const o=await i.json().catch(()=>{});throw(typeof o=="object"&&o!==null?o.error:void 0)==="invalid_grant"?new N("auth-revoked","Dropbox rejected the refresh token (revoked or expired)."):new N("unexpected",`The Dropbox token refresh failed with HTTP ${i.status}.`)}const n=Ku(await i.json());return{accessToken:n.accessToken,accessTokenExpiresAt:s()+n.expiresInSeconds*1e3,refreshToken:n.refreshToken??t.refreshToken}}function e1(t){const e=t.getItem(To);if(t.removeItem(To),e!==null)try{const r=JSON.parse(e);if(typeof r=="object"&&r!==null){const{verifier:s,state:i}=r;if(typeof s=="string"&&typeof i=="string")return{verifier:s,state:i}}}catch{}}async function Yu(t,e){try{return await t(Gg,{method:"POST",body:new URLSearchParams(e)})}catch(r){throw new N("network","Could not reach the Dropbox token endpoint.",{cause:r})}}function Ku(t){if(typeof t=="object"&&t!==null){const{access_token:e,expires_in:r,refresh_token:s}=t;if(typeof e=="string"&&typeof r=="number")return{accessToken:e,expiresInSeconds:r,refreshToken:typeof s=="string"?s:void 0}}throw new N("token-exchange-failed","The Dropbox token response is missing access_token or expires_in.")}const r1="https://api.dropboxapi.com/2/",Nn="https://content.dropboxapi.com/2/",s1="https://notify.dropboxapi.com/2/",i1=300*1e3,n1=3,o1=1;class Wu extends N{constructor(e,r){super("unexpected",`Dropbox ${e} failed with HTTP 409: ${r}`),this.name="DropboxEndpointError",this.summary=r}}class a1{constructor(e,r){this._appKey=e,this._deps=r}async rpc(e,r){const s=await this._authorized(e,i=>{const n={Authorization:`Bearer ${i}`},o={method:"POST",headers:n};return r!==void 0&&(n["Content-Type"]="application/json",o.body=JSON.stringify(r)),this._send(r1+e,o,e)});return jn(e,await s.text())}async downloadRange(e,r,s){const i=await this._authorized("files/download",n=>this._send(`${Nn}files/download`,{method:"POST",headers:{Authorization:`Bearer ${n}`,"Dropbox-API-Arg":Vn({path:e}),Range:`bytes=${r}-${s-1}`}},"files/download"));return Uu(i,r,s)}async download(e){return(await this._authorized("files/download",s=>this._send(`${Nn}files/download`,{method:"POST",headers:{Authorization:`Bearer ${s}`,"Dropbox-API-Arg":Vn({path:e})}},"files/download"))).text()}async upload(e,r){const s=await this._authorized("files/upload",i=>this._send(`${Nn}files/upload`,{method:"POST",headers:{Authorization:`Bearer ${i}`,"Content-Type":"application/octet-stream","Dropbox-API-Arg":Vn(e)},body:r},"files/upload"));return jn("files/upload",await s.text())}async longpoll(e,r,s){let i;try{i=await this._deps.fetch(`${s1}files/list_folder/longpoll`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cursor:e,timeout:r}),signal:s})}catch(l){throw s.aborted?s.reason:new N("network","Could not reach Dropbox (files/list_folder/longpoll).",{cause:l})}if(!i.ok){const l=await hc(i);throw new N("unexpected",`Dropbox files/list_folder/longpoll failed with HTTP ${i.status}: ${l.summary}`)}const n=jn("files/list_folder/longpoll",await i.text()),{changes:o,backoff:a}=typeof n=="object"&&n!==null?n:{};if(typeof o!="boolean")throw new N("unexpected","files/list_folder/longpoll returned no changes flag.");return{changes:o,backoff:typeof a=="number"&&a>0?a:0}}async _authorized(e,r){let s=await this._currentAccessToken(),i=!1,n=0;for(;;){const o=await r(s);if(o.ok)return o;const a=await hc(o);if(o.status===401&&a.tag==="expired_access_token"&&!i){i=!0,s=(await this._refresh()).accessToken;continue}if(o.status===401&&a.tag==="missing_scope")throw new N("missing-scope",`Dropbox ${e} needs a permission this connection doesn't have (${a.summary}).`);if(o.status===401)throw new N("auth-revoked",`Dropbox rejected the access token on ${e} (${a.summary}).`);if(o.status===429){if(n>=n1)throw new N("rate-limited",`Dropbox kept rate-limiting ${e} after ${n} retries.`);n++,await this._deps.sleep(a.retryAfterSeconds*1e3);continue}throw o.status===409?new Wu(e,a.summary):new N("unexpected",`Dropbox ${e} failed with HTTP ${o.status}: ${a.summary}`)}}async _currentAccessToken(){const e=await this._deps.tokenStore.load();if(!e)throw new N("auth-revoked","There is no stored Dropbox session.");return e.accessTokenExpiresAt-i1>this._deps.now()?e.accessToken:(await this._refresh()).accessToken}_refresh(){return this._refreshing??=this._refreshAndStore().finally(()=>{this._refreshing=void 0}),this._refreshing}async _refreshAndStore(){const e=await this._deps.tokenStore.load();if(!e)throw new N("auth-revoked","There is no stored Dropbox session to refresh.");const r=await t1(e,this._appKey,this._deps.fetch,this._deps.now);return await this._deps.tokenStore.save(r),r}async _send(e,r,s){try{return await this._deps.fetch(e,r)}catch(i){throw new N("network",`Could not reach Dropbox (${s}).`,{cause:i})}}}function Vn(t){return JSON.stringify(t).replace(/[\u007f-\uffff]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}function jn(t,e){if(e)try{return JSON.parse(e)}catch(r){throw new N("unexpected",`Dropbox ${t} returned a body that isn't JSON.`,{cause:r})}}async function hc(t){const e=Number(t.headers.get("Retry-After")),r=Number.isFinite(e)&&e>0?e:o1,s=await t.text().catch(()=>"");let i;try{i=JSON.parse(s)}catch{return{summary:s.slice(0,200)||t.statusText,retryAfterSeconds:r}}const n=typeof i=="object"&&i!==null?i:{},o=typeof n.error=="object"&&n.error!==null?n.error:{},a=typeof o[".tag"]=="string"?o[".tag"]:void 0,l=typeof o.retry_after=="number"&&o.retry_after>0?o.retry_after:r;return{tag:a,summary:typeof n.error_summary=="string"?n.error_summary:t.statusText,retryAfterSeconds:l}}const l1={path:"",recursive:!0,limit:2e3,include_non_downloadable_files:!1};function c1(t){return t.toLowerCase().endsWith(".mp3")}function pc(t){return t.startsWith("/")?t.slice(1):t}function fc(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new N("unexpected","files/list_folder returned no entries, cursor or has_more.");const r=[];for(const s of e.entries){if(typeof s!="object"||s===null)continue;const i=s;i[".tag"]==="file"&&(typeof i.name!="string"||!c1(i.name)||typeof i.id!="string"||typeof i.path_display!="string"||typeof i.path_lower!="string"||typeof i.size!="number"||typeof i.rev!="string"||typeof i.server_modified!="string"||r.push({id:i.id,path:pc(i.path_display),pathKey:pc(i.path_lower),name:i.name,size:i.size,rev:i.rev,modified:i.server_modified}))}return{files:r,cursor:e.cursor,hasMore:e.has_more}}const Ro=(t,e)=>e.some(r=>t instanceof r);let mc,gc;function d1(){return mc||(mc=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction])}function u1(){return gc||(gc=["advance","continue","continuePrimaryKey"].map(t=>IDBCursor.prototype[t]))}const Po=new WeakMap,Un=new WeakMap,en=new WeakMap;function h1(t){const e=new Promise((r,s)=>{const i=()=>{t.removeEventListener("success",n),t.removeEventListener("error",o)},n=()=>{r(ie(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",n),t.addEventListener("error",o)});return en.set(e,t),e}function p1(t){if(Po.has(t))return;const e=new Promise((r,s)=>{const i=()=>{t.removeEventListener("complete",n),t.removeEventListener("error",o),t.removeEventListener("abort",o)},n=()=>{r(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",n),t.addEventListener("error",o),t.addEventListener("abort",o)});Po.set(t,e)}let Mo={get(t,e,r){if(t instanceof IDBTransaction){if(e==="done")return Po.get(t);if(e==="store")return r.objectStoreNames[1]?void 0:r.objectStore(r.objectStoreNames[0])}return ie(t[e])},set(t,e,r){return t[e]=r,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Xu(t){Mo=t(Mo)}function f1(t){return u1().includes(t)?function(...e){return t.apply(Oo(this),e),ie(this.request)}:function(...e){return ie(t.apply(Oo(this),e))}}function m1(t){return typeof t=="function"?f1(t):(t instanceof IDBTransaction&&p1(t),Ro(t,d1())?new Proxy(t,Mo):t)}function ie(t){if(t instanceof IDBRequest)return h1(t);if(Un.has(t))return Un.get(t);const e=m1(t);return Object.is(e,t)||(Un.set(t,e),en.set(e,t)),e}const Oo=t=>en.get(t);function Gu(t,e,{blocked:r,upgrade:s,blocking:i,terminated:n}={}){const o=indexedDB.open(t,e),a=ie(o);return s&&o.addEventListener("upgradeneeded",l=>{s(ie(o.result),l.oldVersion,l.newVersion,ie(o.transaction),l)}),r&&o.addEventListener("blocked",l=>r(l.oldVersion,l.newVersion,l)),a.then(l=>{n&&l.addEventListener("close",()=>n()),i&&l.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}function g1(t,{blocked:e}={}){const r=indexedDB.deleteDatabase(t);return e&&r.addEventListener("blocked",s=>e(s.oldVersion,s)),ie(r).then(()=>{})}const v1=["get","getKey","getAll","getAllKeys","count"],w1=["put","add","delete","clear"],Hn={};function vc(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Hn[e])return Hn[e];const r=e.replace(/FromIndex$/,""),s=e!==r,i=w1.includes(r);if(!(r in(s?IDBIndex:IDBObjectStore).prototype)||!(i||v1.includes(r)))return;const n=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let d=l.store;return s&&(d=d.index(a.shift())),(await Promise.all([d[r](...a),i&&l.done]))[0]};return Hn[e]=n}Xu(t=>({...t,get:(e,r,s)=>vc(e,r)||t.get(e,r,s),has:(e,r)=>!!vc(e,r)||t.has(e,r)}));const y1=["advance","continue","continuePrimaryKey"],wc={},zo=new WeakMap,Ju=new WeakMap,b1={get(t,e){if(!y1.includes(e))return t[e];let r=wc[e];return r||(r=wc[e]=function(...s){zo.set(this,Ju.get(this)[e](...s))}),r}};async function*_1(...t){let e=this;if(e instanceof IDBCursor||(e=await e.openCursor(...t)),!e)return;e=e;const r=new Proxy(e,b1);for(Ju.set(r,e),en.set(r,Oo(e));e;)yield r,e=await(zo.get(r)||e.continue()),zo.delete(r)}function yc(t,e){return e===Symbol.asyncIterator&&Ro(t,[IDBIndex,IDBObjectStore,IDBCursor])||e==="iterate"&&Ro(t,[IDBIndex,IDBObjectStore])}Xu(t=>({...t,get(e,r,s){return yc(e,r)?_1:t.get(e,r,s)},has(e,r){return yc(e,r)||t.has(e,r)}}));const x1="musicon",C1=2;function $1(t,e){return Gu(x1,C1,{terminated:t,upgrade(r,s){s<1&&(e?.(),r.createObjectStore("playlists",{keyPath:"id"}),r.createObjectStore("stations",{keyPath:"id"}),r.createObjectStore("videos",{keyPath:"id"}),r.createObjectStore("plays",{keyPath:"playedAt"}),r.createObjectStore("settings").put(crypto.randomUUID(),"database-id"),r.createObjectStore("sessions")),s<2&&r.createObjectStore("sync")}})}class Zu extends Error{constructor(){super("The site’s data was cleared while the app was open; nothing more is saved until a reload."),this.name="SavedDataClearedError"}}let Io,Fo;function rn(){return Io??=k1(),Io}async function k1(){let t=!1;const e=await $1(()=>{Io=void 0},()=>{t=!0}),r=await e.get("settings","database-id");if(Fo??={id:r,madeNew:t},r===Fo.id)return e;throw e.close(),new Zu}function S1(){return Fo?.madeNew===!0}async function sn(t,e,r,s,i){const n=new Map(r.map(h=>[i(h),h])),o=new Set(s.map(i)),a=s.filter(h=>n.get(i(h))!==h),l=[...n.keys()].filter(h=>!o.has(h));if(a.length===0&&l.length===0)return;const d=t.transaction(e,"readwrite");await Promise.all([...a.map(h=>d.store.put(h)),...l.map(h=>d.store.delete(h)),d.done])}async function St(t,e){try{await e(await rn())}catch(r){X.warn(`${t} could not be saved on this device`,{reason:r instanceof Error?r.name:String(r)})}}function L1(t){if(typeof t!="object"||t===null)return!1;const e=t;return typeof e.accessToken=="string"&&typeof e.accessTokenExpiresAt=="number"&&typeof e.refreshToken=="string"}function A1(t){async function e(){try{return await t()}catch(r){if(r instanceof Zu)return;throw r}}return{async load(){const r=await e(),s=await r?.get("sessions","dropbox");if(s!==void 0){if(L1(s))return{accessToken:s.accessToken,accessTokenExpiresAt:s.accessTokenExpiresAt,refreshToken:s.refreshToken};await r?.delete("sessions","dropbox")}},async save(r){const{accessToken:s,accessTokenExpiresAt:i,refreshToken:n}=r;await(await t()).put("sessions",{accessToken:s,accessTokenExpiresAt:i,refreshToken:n},"dropbox")},async clear(){await(await e())?.delete("sessions","dropbox")}}}const E1=14400*1e3,Ps="/.musicon",T1=90;function R1(){return{tokens:A1(rn),pendingStorage:sessionStorage,fetch:(t,e)=>fetch(t,e),now:()=>Date.now(),sleep:t=>new Promise(e=>setTimeout(e,t)),redirect:t=>window.location.assign(t)}}class P1{constructor(e,r=R1()){this.id="dropbox",this.label="Dropbox",this._config=e,this._deps=r,this._tokens=r.tokens,this._client=new a1(e.appKey,{tokenStore:this._tokens,fetch:r.fetch,now:r.now,sleep:r.sleep})}async beginConnect(){this._deps.redirect(await Zg(this._config,this._deps.pendingStorage))}async completeConnect(e){const r=await Qg(e,this._config,this._deps.pendingStorage,this._deps.fetch,this._deps.now);await this._tokens.save(r);try{return await this._currentAccount()}catch(s){throw await this._tokens.clear(),s}}async restore(){if(await this._tokens.load())try{return await this._currentAccount()}catch(e){if(!se(e,"auth-revoked"))throw e;await this._tokens.clear();return}}async disconnect(){if(await this._tokens.load())try{await this._client.rpc("auth/token/revoke")}catch(e){X.warn("Dropbox token revoke failed; forgetting the session locally anyway.",{code:se(e)?e.code:"unknown"})}finally{await this._tokens.clear()}}async listAudioFiles(e){let r=fc(await this._client.rpc("files/list_folder",l1));for(e(r.files);r.hasMore;)r=fc(await this._client.rpc("files/list_folder/continue",{cursor:r.cursor})),e(r.files)}async getStreamUrl(e){const r=this._deps.now(),s=await this._client.rpc("files/get_temporary_link",{path:e}),i=typeof s=="object"&&s!==null?s.link:void 0;if(typeof i!="string")throw new N("unexpected","files/get_temporary_link returned no link.");return{url:i,expiresAt:r+E1}}async readRange(e,r,s){if(s<=r)return new Uint8Array;if(this._rangeRoute==="link")return this._readRangeFromLink(e,r,s);try{const n=await this._client.downloadRange(e,r,s);return this._rangeRoute="download",n}catch(n){if(this._rangeRoute==="download"||!se(n,"network"))throw n;X.warn("A ranged download from Dropbox got no answer; trying a temporary link instead.")}const i=await this._readRangeFromLink(e,r,s);return this._rangeRoute="link",i}async listDataFolder(){let e;try{e=await this._client.rpc("files/list_folder",{path:Ps,recursive:!1})}catch(s){if(!qn(s,"path/not_found"))throw s;await this._createDataFolder(),e=await this._client.rpc("files/list_folder",{path:Ps,recursive:!1})}const r=new Map;for(;;){const s=M1(e);for(const[i,n]of s.revisions)r.set(i,n);if(!s.hasMore)return{revisions:r,cursor:s.cursor};e=await this._client.rpc("files/list_folder/continue",{cursor:s.cursor})}}readDataFile(e){return this._client.download(`rev:${e}`)}async writeDataFile(e,r,s){let i;try{i=await this._client.upload({path:`${Ps}/${e}`,mode:s===void 0?"add":{".tag":"update",update:s},autorename:!1,mute:!0,strict_conflict:!0},r)}catch(o){throw qn(o,"path/conflict")?new Eo(`${e} changed in Dropbox since revision ${s??"(none)"}.`,{cause:o}):o}const n=typeof i=="object"&&i!==null?i.rev:void 0;if(typeof n!="string")throw new N("unexpected","files/upload returned no rev.");return n}async waitForDataChange(e,r){const{changes:s,backoff:i}=await this._client.longpoll(e,T1,r);return{changed:s,backoffSeconds:i}}async _createDataFolder(){try{await this._client.rpc("files/create_folder_v2",{path:Ps,autorename:!1})}catch(e){if(!qn(e,"path/conflict"))throw e}}async _readRangeFromLink(e,r,s){const{url:i}=await this.getStreamUrl(e);let n;try{n=await this._deps.fetch(i,{headers:{Range:`bytes=${r}-${s-1}`}})}catch(o){throw new N("network","Could not read part of a file from its Dropbox link.",{cause:o})}if(!n.ok)throw new N("unexpected",`A Dropbox link answered HTTP ${n.status} to a range read.`);return Uu(n,r,s)}async _currentAccount(){return O1(await this._client.rpc("users/get_current_account"))}}function qn(t,e){return t instanceof Wu&&t.summary.startsWith(e)}function M1(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new N("unexpected","files/list_folder returned no entries, cursor or has_more for the data folder.");const r=new Map;for(const s of e.entries){const{".tag":i,name:n,rev:o}=typeof s=="object"&&s!==null?s:{};i==="file"&&typeof n=="string"&&typeof o=="string"&&r.set(n,o)}return{revisions:r,cursor:e.cursor,hasMore:e.has_more}}function O1(t){if(typeof t=="object"&&t!==null){const{account_id:e,name:r,email:s}=t,i=typeof r=="object"&&r!==null?r.display_name:void 0;if(typeof e=="string"&&typeof s=="string")return{providerId:"dropbox",accountId:e,displayName:typeof i=="string"?i:s,email:s}}throw new N("unexpected","users/get_current_account returned no account_id or email.")}let bc;function ve(t){switch(t){case"dropbox":return bc??=new P1({appKey:kf,redirectUri:`${window.location.origin}${hu}`}),bc}}function Lr(t,e){return se(e)?(X.warn(`${t} failed`,{code:e.code,message:e.message}),e.code):(X.error(`${t} failed unexpectedly`,{error:e}),"unexpected")}const z1={status:"restoring"},nr=U("connection/restore",async(t,{rejectWithValue:e})=>{try{return await ve("dropbox").restore()}catch(r){return e(Lr("Restoring the Dropbox session",r))}}),gi=U("connection/begin",async(t,{rejectWithValue:e})=>{try{await ve("dropbox").beginConnect()}catch(r){return e(Lr("Starting the Dropbox connection",r))}}),Me=U("connection/complete",async(t,{rejectWithValue:e})=>{try{return await ve("dropbox").completeConnect(new URL(t))}catch(r){return e(Lr("Completing the Dropbox connection",r))}}),ct=U("connection/disconnect",async(t,{rejectWithValue:e})=>{try{await ve("dropbox").disconnect()}catch(r){return e(Lr("Disconnecting Dropbox",r))}}),Qu=gt({name:"connection",initialState:z1,reducers:{connectionLost(t,e){return{status:"error",error:e.payload}},connectedNoteDismissed(t){delete t.justConnected}},extraReducers:t=>{t.addCase(nr.pending,e=>{e.status="restoring",e.error=void 0}).addCase(nr.fulfilled,(e,r)=>{e.account=r.payload,e.status=r.payload?"connected":"disconnected"}).addCase(nr.rejected,(e,r)=>{e.account=void 0,e.status="error",e.error=r.payload??"unexpected"}).addCase(gi.pending,e=>{e.status="connecting",e.error=void 0}).addCase(gi.rejected,(e,r)=>{e.status="error",e.error=r.payload??"unexpected"}).addCase(Me.pending,e=>{e.status="connecting",e.error=void 0}).addCase(Me.fulfilled,(e,r)=>{e.status="connected",e.account=r.payload,e.justConnected=!0}).addCase(Me.rejected,(e,r)=>{e.status="error",e.account=void 0,e.error=r.payload??"unexpected"}).addCase(ct.fulfilled,()=>({status:"disconnected"})).addCase(ct.rejected,()=>({status:"disconnected"}))}}),{connectionLost:Dt,connectedNoteDismissed:I1}=Qu.actions,F1=Qu.reducer;function Bt(t){return t.connection.status}function th(t){return t.connection.account}function eh(t){return t.connection.error}function D1(t){return t.connection.status==="connected"&&t.connection.justConnected===!0}const lt=Yg();function B1(){return{runsIn:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches?"installed":"tab",fromDropbox:xa(Ui())?.page==="auth-callback",newStorage:S1(),installEvent:Tf()}}function N1(t=Af(),e=B1(),r=Ef()){e.fromDropbox||t.pageView({runsIn:e.runsIn}),e.installEvent?Sf(t,r):e.runsIn==="installed"&&e.newStorage&&Lf(t,"first-opening");const s=i=>t.track("dropbox_connect",{result:"failed",reason:i??"unexpected"});lt.startListening({actionCreator:Me.fulfilled,effect:()=>t.track("dropbox_connect",{result:"connected"})}),lt.startListening({actionCreator:gi.rejected,effect:i=>s(i.payload)}),lt.startListening({actionCreator:Me.rejected,effect:i=>s(i.payload)})}var V1={builtAt:"2026-12-11T20:06:20.294Z",commit:"b0fade4"};const rh=V1,j1="version.json";function U1(t){if(typeof t!="object"||t===null)return;const{builtAt:e}=t;return typeof e=="string"&&e!==""?e:void 0}async function H1(t,e=fetch){try{const r=await e(`/${j1}`,{cache:"no-store"});if(!r.ok)return!1;const s=U1(await r.json());return s!==void 0&&s!==t}catch{return!1}}const or=U("appUpdate/check",()=>H1(rh.builtAt),{condition:(t,{getState:e})=>!e().appUpdate.newBuildReady&&!e().appUpdate.checking}),q1=gt({name:"appUpdate",initialState:{newBuildReady:!1,checking:!1},reducers:{},extraReducers:t=>{t.addCase(or.pending,e=>{e.checking=!0}).addCase(or.fulfilled,(e,r)=>{e.checking=!1,r.payload&&(e.newBuildReady=!0)}).addCase(or.rejected,e=>{e.checking=!1})}}),Y1=q1.reducer;function sh(t){return t.appUpdate.newBuildReady}const ih=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function nh(t,e){return(t.trackNo??1/0)-(e.trackNo??1/0)||ih.compare(t.fileName,e.fileName)}function _c(t){return t.join("/").toLowerCase()}function K1(t){const e={key:"",name:"",path:[],trackCount:0,folders:[],tracks:[]},r=new Map([["",e]]);for(const s of t){if(e.trackCount++,!s.folderKey){e.tracks.push(s);continue}const i=s.folderKey.split("/"),n=s.folder.split("/");let o=e;for(let a=0;a<i.length;a++){const l=i.slice(0,a+1).join("/");let d=r.get(l);if(!d){const h=o.path.concat(n[a]??i[a]);d={key:l,name:h[a],path:h,parentKey:o.key,trackCount:0,folders:[],tracks:[]},r.set(l,d),o.folders.push(d)}d.trackCount++,o=d}o.tracks.push(s)}for(const s of r.values())s.folders.sort((i,n)=>ih.compare(i.name,n.name)),s.tracks.sort(nh);return{root:e,nodes:r}}function W1(t,e){let r=e;for(;r&&!t.nodes.has(r);)r=r.slice(0,Math.max(0,r.lastIndexOf("/")));return t.nodes.get(r)??t.root}const X1=/^(?:(\d{1,3})\s*[-.)]\s*|(0\d)\s+)(?=\S)/;function G1(t){let e=t.replace(/\.[^./]+$/,"").replace(/_/g," ").replace(/\s+/g," ").trim(),r;const s=X1.exec(e);s&&(r=Number(s[1]??s[2]),e=e.slice(s[0].length));const i=e.indexOf(" - ");if(i>0){const n=e.slice(0,i).trim(),o=e.slice(i+3).trim();if(n&&o)return{title:o,artist:n,trackNo:r}}return{title:e||t,trackNo:r}}function le(t){return t.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()}function Oa(t){return le(t.filter(Boolean).join(`
`))}function J1(t,e){const r=le(e).split(/\s+/).filter(Boolean);return t.filter(s=>r.every(i=>s.searchText.includes(i)))}function Z1(t){return Oa([t.title,t.artist,t.album,t.genre,t.path])}function xc(t){const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function Q1(t){const e=G1(t.name),r=xc(t.path),s=r?r.slice(r.lastIndexOf("/")+1):void 0;return{id:t.id,path:t.path,folder:r,folderKey:xc(t.pathKey),fileName:t.name,size:t.size,rev:t.rev,title:e.title,artist:e.artist,album:s,trackNo:e.trackNo,tagStatus:"pending",searchText:Oa([e.title,e.artist,s,t.path])}}function tv(t,e){if(t.tagStatus=e.status,e.status!=="read")return;const{tags:r}=e;t.title=r.title??t.title,t.artist=r.artist??t.artist,t.album=r.album??t.album,t.genre=r.genre??t.genre,t.trackNo=r.trackNo??t.trackNo,t.year=r.year??t.year,t.durationSec??=r.durationSec,t.searchText=Z1(t)}const ev=[{src:"/icons/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"/icons/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"/icons/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}];function za(){return typeof navigator<"u"&&"mediaSession"in navigator}function Cc(t){if(!za())return;const e=[["play",()=>t.play()],["pause",()=>t.pause()],["seekto",r=>t.seekTo(r.seekTime??0)],["previoustrack",()=>t.previous()],["nexttrack",()=>t.next()],["seekbackward",null],["seekforward",null]];for(const[r,s]of e)try{navigator.mediaSession.setActionHandler(r,s)}catch{}}const rv=ev.filter(t=>t.purpose==="any").map(({src:t,sizes:e,type:r})=>({src:t,sizes:e,type:r}));function Ia(t){za()&&(navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist??"",album:t.album??"",artwork:rv}))}function sv(t){if(!za())return;const{mediaSession:e}=navigator;e.playbackState=t.status==="idle"?"none":t.status==="playing"||t.status==="loading"?"playing":"paused";try{const{duration:r,position:s}=t;r!==void 0&&r>0&&Number.isFinite(r)?e.setPositionState({duration:r,position:Math.min(Math.max(s,0),r),playbackRate:1}):e.setPositionState()}catch{}}const iv="application/vnd.apple.mpegurl";class nv{constructor(e,r,s,i){this._loadCount=0,this._stopped=!1,this._audio=e,this._events=r,this._attachHls=i,e.volume=Yn(s.volume,0,1),e.muted=s.muted;const n=(o,a)=>e.addEventListener(o,()=>{this._stopped||a()});n("playing",()=>r.statusChanged("playing")),n("pause",()=>{e.ended||r.statusChanged("paused")}),n("waiting",()=>r.statusChanged("loading")),n("ended",()=>r.statusChanged("ended")),n("timeupdate",()=>r.positionChanged(e.currentTime)),n("durationchange",()=>{Number.isFinite(e.duration)&&r.durationChanged(e.duration)}),n("error",()=>r.failed()),e.addEventListener("volumechange",()=>r.volumeChanged(e.volume,e.muted))}async load(e,r=0){this._releaseHls(),this._stopped=!1,this._audio.src=e,r>0&&(this._audio.currentTime=r),await this._play()}async loadStream(e,r){if(!r||!this._attachHls||this._audio.canPlayType(iv)!==""){await this.load(e);return}this._releaseHls(),this._stopped=!1,this._audio.removeAttribute("src"),this._audio.load();const s=this._loadCount,i=()=>s!==this._loadCount;let n;try{n=await this._attachHls(e,()=>{i()||this._events.failed()})}catch(o){X.warn("HLS stream could not start",{reason:o instanceof Error?o.message:String(o)}),i()||this._events.failed();return}if(i()){n.destroy();return}this._hls=n,await this._play()}async play(){this._stopped=!1,await this._play()}pause(){this._audio.pause()}async toggle(){this._audio.paused||this._audio.ended?(this._stopped=!1,await this._play()):this._audio.pause()}seek(e){const r=Number.isFinite(this._audio.duration)?this._audio.duration:Number.POSITIVE_INFINITY;this._audio.currentTime=Yn(e,0,r),this._events.positionChanged(this._audio.currentTime)}setVolume(e){this._audio.volume=Yn(e,0,1),e>0&&this._audio.muted&&(this._audio.muted=!1)}setMuted(e){this._audio.muted=e}stop(){this._releaseHls(),this._stopped=!0,this._audio.pause(),this._audio.removeAttribute("src"),this._audio.load(),this._events.statusChanged("idle")}_releaseHls(){this._loadCount+=1,this._hls?.destroy(),this._hls=void 0}async _play(){try{await this._audio.play()}catch(e){const r=e instanceof DOMException?e.name:void 0;if(r==="AbortError")return;if(r==="NotAllowedError"){this._events.statusChanged("paused");return}if(r==="NotSupportedError")return;X.warn("Audio playback could not start",{name:r??String(e)})}}}function Yn(t,e,r){return Math.min(r,Math.max(e,t))}const ov="modulepreload",av=function(t){return"/"+t},$c={},oh=function(e,r,s){let i=Promise.resolve();if(r&&r.length>0){let o=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");i=o(r.map(d=>{if(d=av(d),d in $c)return;$c[d]=!0;const h=d.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const v=document.createElement("link");if(v.rel=h?"stylesheet":ov,h||(v.as="script"),v.crossOrigin="",v.href=d,l&&v.setAttribute("nonce",l),document.head.appendChild(v),h)return new Promise((p,g)=>{v.addEventListener("load",p),v.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&n(a.reason);return e().catch(n)})};class lv extends Error{constructor(){super("This browser can play neither HLS nor Media Source Extensions."),this.name="HlsUnsupportedError"}}class cv extends Error{constructor(e){super(`The HLS stream could not be loaded: ${e}.`),this.details=e,this.name="HlsStreamError"}}async function dv(t,e,r){const{default:s}=await oh(async()=>{const{default:n}=await import("./hls.light-C7zuJTdl.js");return{default:n}},[]);if(!s.isSupported())throw new lv;const i=new s;return await new Promise((n,o)=>{let a=!1;i.on(s.Events.MANIFEST_PARSED,()=>{a=!0,n()}),i.on(s.Events.ERROR,(l,d)=>{if(d.fatal){if(!a){i.destroy(),o(new cv(d.details));return}X.warn("HLS stream failed",{type:d.type,details:d.details}),r()}}),i.loadSource(e),i.attachMedia(t)}),{destroy:()=>i.destroy()}}const uv=600*1e3;class hv{constructor(e){this._links=new Map,this._deps=e}async resolvePlaybackUrl(e){const r=this._links.get(e.id);if(r&&r.rev===e.rev&&r.expiresAt-uv>this._deps.now())return r.url;const s=await this._deps.getStreamUrl(e.id);return this._links.set(e.id,{...s,rev:e.rev}),s.url}invalidate(e){this._links.delete(e)}clear(){this._links.clear()}}const pv="ms-video-host",fv="ms-video-frame";class mv{constructor(e,r=window){this._targets=[],this._loaded=!1,this._placedRect="",this._place=()=>{this._targets.some(i=>!i.isConnected)&&(this._targets=this._targets.filter(i=>i.isConnected));const s=this._loaded?this._uncoveredTarget():void 0;s?this._placeOver(s):this._placeNowhere(),this._frame=this._targets.length>0?this._window.requestAnimationFrame(this._place):void 0},this._host=e,this._window=r}show(){this._loaded=!0,this._restart()}hide(){this._loaded=!1,this._restart()}dock(e){this._targets=[...this._targets.filter(r=>r!==e),e],this._restart()}undock(e){this._targets.includes(e)&&(this._targets=this._targets.filter(r=>r!==e),this._restart())}shownOver(){return this._host.hidden?void 0:this._placedOn}_restart(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this._placedOn=void 0,this._place()}_placeOver(e){const{top:r,left:s,width:i,height:n}=e.getBoundingClientRect(),o=`${r}|${s}|${i}|${n}`;if(e===this._placedOn&&o===this._placedRect)return;const{style:a}=this._host;e!==this._placedOn&&(a.borderRadius=this._window.getComputedStyle(e).borderRadius),this._placedOn=e,this._placedRect=o,a.top=`${r}px`,a.left=`${s}px`,a.width=`${i}px`,a.height=`${n}px`,this._host.hidden=!1}_uncoveredTarget(){for(let e=this._targets.length-1;e>=0;e-=1){const r=this._targets[e];if(r.closest("[inert]")===null)return r}}_placeNowhere(){this._placedOn=void 0,this._host.hidden=!0}}function gv(t=document){const e=t.createElement("div");e.className=pv,e.hidden=!0;const r=t.createElement("div");r.className=fv,e.append(r),t.body.append(e);const s=new mv(e);return{surface:{createFrame(n,o){const a=new URLSearchParams({enablejsapi:"1",origin:t.location.origin,autoplay:"1",playsinline:"1",rel:"0",start:String(Math.max(0,Math.floor(o)))}),l=t.createElement("iframe");return l.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(n)}?${a}`,l.title="YouTube video player",l.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),l.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r.replaceChildren(l),l},show:()=>s.show(),hide:()=>s.hide()},dock:s}}class kc extends Error{constructor(){super("YouTube’s player script could not be loaded."),this.name="YouTubeApiLoadError"}}const vv="https://www.youtube.com/iframe_api";let Kn;function wv(){return Kn??=new Promise((t,e)=>{if(window.YT?.Player){t(window.YT);return}const r=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{r?.(),window.YT?.Player?t(window.YT):e(new kc)};const s=document.createElement("script");s.src=vv,s.async=!0,s.addEventListener("error",()=>{Kn=void 0,s.remove(),e(new kc)}),document.head.append(s)}),Kn}class yv extends Error{constructor(){super("The YouTube player did not become ready in time."),this.name="YouTubePlayerTimeoutError"}}const bv=-1,_v=0,xv=1,Cv=2,$v=3,kv=5,Sv=15e3,Lv=500,Av=6e3,Wn=-2;class Ev{constructor(e,r){this._loadCount=0,this._active=!1,this._ended=!1,this._lastState=Wn,this._lastDuration=0,this._volume={volume:1,muted:!1},this._deps=e,this._events=r}async load(e,r=0){const s=++this._loadCount;this._active=!0,this._ended=!1,this._lastState=Wn,this._lastDuration=0,this._stopPolling(),this._clearStall(),this._deps.surface.show();let i;try{i=await this._ensurePlayer(e,r)}catch(o){if(X.warn("YouTube player could not start",{reason:o instanceof Error?o.name:String(o)}),s!==this._loadCount)return;this._deps.surface.hide(),this._events.failed("playback-failed");return}if(s!==this._loadCount){this._active||i.stopVideo();return}const n=this._initialId;this._initialId=void 0,n!==e&&i.loadVideoById(e,r),this._applyVolume(i),this._stall=setTimeout(()=>this._handleStall(s),Av)}play(){!this._player||!this._active||(this._ended&&this._player.seekTo(0,!0),this._player.playVideo())}pause(){this._player?.pauseVideo()}seek(e){!this._player||!this._active||(this._player.seekTo(Math.max(0,e),!0),this._events.positionChanged(Math.max(0,e)))}setVolume(e,r){this._volume={volume:e,muted:r},this._player&&this._applyVolume(this._player)}stop(){this._loadCount+=1,this._active=!1,this._stopPolling(),this._clearStall(),this._player?.stopVideo(),this._deps.surface.hide()}_ensurePlayer(e,r){return this._creating||(this._initialId=e,this._creating=this._create(e,r),this._creating.catch(()=>{this._creating=void 0,this._initialId=void 0})),this._creating}async _create(e,r){const s=await this._deps.loadApi(),i=this._deps.surface.createFrame(e,r);return await new Promise((n,o)=>{const a=setTimeout(()=>o(new yv),Sv),l=new s.Player(i,{events:{onReady:()=>{clearTimeout(a),this._player=l,n(l)},onStateChange:d=>this._handleState(d.data),onError:d=>this._handleError(d.data)}})})}_handleState(e){if(this._active)switch(this._lastState=e,e){case xv:this._clearStall(),this._ended=!1,this._events.statusChanged("playing"),this._startPolling();break;case $v:this._events.statusChanged("loading");break;case Cv:case kv:this._clearStall(),this._stopPolling(),this._sample(),this._events.statusChanged("paused");break;case _v:this._clearStall(),this._stopPolling(),this._ended=!0,this._sample(),this._events.statusChanged("ended");break}}_handleError(e){this._active&&(this._stopPolling(),this._clearStall(),this._events.failed(Tv(e)))}_handleStall(e){e!==this._loadCount||!this._active||(this._lastState===bv||this._lastState===Wn)&&this._events.statusChanged("paused")}_startPolling(){this._poll===void 0&&(this._poll=setInterval(()=>this._sample(),Lv),this._sample())}_stopPolling(){clearInterval(this._poll),this._poll=void 0}_clearStall(){clearTimeout(this._stall),this._stall=void 0}_sample(){const e=this._player;if(!e||!this._active)return;this._events.positionChanged(e.getCurrentTime());const r=e.getDuration();r>0&&r!==this._lastDuration&&(this._lastDuration=r,this._events.durationChanged(r))}_applyVolume(e){e.setVolume(Math.round(Math.min(1,Math.max(0,this._volume.volume))*100)),this._volume.muted?e.mute():e.unMute()}}function Tv(t){switch(t){case 2:case 100:return"unavailable";case 101:case 150:case 153:return"embedding-blocked";default:return"playback-failed"}}class nn extends Error{constructor(){super("initPlayer() must run before the player is used."),this.name="PlayerNotInitialisedError"}}let Do,Bo,No,Vo;function Rv(t,e,r){const s=new Audio;s.preload="auto",Do=new nv(s,t,e,(n,o)=>dv(s,n,o)),Bo=new hv({getStreamUrl:n=>ve("dropbox").getStreamUrl(n),now:()=>Date.now()});const i=gv();Vo=i.dock,No=new Ev({loadApi:wv,surface:i.surface},r)}function tt(){if(!Do)throw new nn;return Do}function on(){if(!Bo)throw new nn;return Bo}function yt(){if(!No)throw new nn;return No}function ar(){if(!Vo)throw new nn;return Vo}const ah={volume:.8,muted:!1};async function lh(t){return ch(await t.get("settings","volume"))??ah}function ch(t){if(typeof t!="object"||t===null)return;const{volume:e,muted:r}=t;return typeof e=="number"&&e>=0&&e<=1&&typeof r=="boolean"?{volume:e,muted:r}:void 0}async function Fa(t,e){await t.put("settings",{volume:e.volume,muted:e.muted},"volume")}const Ks="dropbox:",Ws="radio:",Xs="youtube:";function Lt(t){return`${Ks}${t}`}function gs(t){return`${Ws}${t}`}function an(t){return`${Xs}${t}`}function G(t){if(t.startsWith(Ks)&&t.length>Ks.length)return{kind:"track",source:"dropbox",id:t.slice(Ks.length)};if(t.startsWith(Ws)&&t.length>Ws.length)return{kind:"station",id:t.slice(Ws.length)};if(t.startsWith(Xs)&&t.length>Xs.length)return{kind:"video",id:t.slice(Xs.length)}}function Kr(t){return G(t)?.kind==="station"}const Pv=[1e3,3e3,8e3],Mv=2e4;function Ov(t){return Pv[t]}function dh(t){if(t.album)return t.year===void 0?t.album:`${t.album} (${t.year})`}function uh(t){return t.artist??(t.folder.slice(t.folder.lastIndexOf("/")+1)||void 0)}function hh(t){return[t.artist,dh(t)].filter(Boolean).join(" — ")||t.folder.slice(t.folder.lastIndexOf("/")+1)}function zv(t){let e=2166136261;for(let r=0;r<t.length;r++)e^=t.charCodeAt(r),e=Math.imul(e,16777619);return(e>>>0)%360}let Sc;function vs(t){try{return Sc??=new Intl.DisplayNames(void 0,{type:"region"}),Sc.of(t)??t}catch(e){if(e instanceof RangeError)return t;throw e}}function es(t){let e;try{e=new URL(t.trim())}catch(r){if(r instanceof TypeError)return;throw r}return e.protocol==="http:"||e.protocol==="https:"?e:void 0}function jo(t){return t.pathname.toLowerCase().endsWith(".m3u8")}function Iv(t){return t.hostname.replace(/^www\./,"")}function Fv(t){const e=es(t);return e?e.host:t}const Dv=2;function Bv(t){return t.source==="link"?Fv(t.streams[0]):[t.country&&vs(t.country),t.tags.slice(0,Dv).join(", ")].filter(Boolean).join(" · ")}function Nv({codec:t,bitrate:e}){return[t,e].filter(Boolean).join(" ")||void 0}function Da(t,e){return{ref:gs(t.id),id:t.id,name:t.name,streams:t.streams,isHls:t.isHls,source:t.source,kept:e,favorite:e&&t.favorite===!0,subtitle:Bv(t),format:Nv(t),country:t.country,tags:t.tags}}function ph(t){return`https://www.youtube.com/watch?v=${t}`}function fh(t){return`https://i.ytimg.com/vi/${t}/mqdefault.jpg`}function Vv(t){return{ref:an(t.id),id:t.id,title:t.title,artist:t.artist,channel:t.channel,subtitle:[t.artist??t.channel,"YouTube"].filter(Boolean).join(" · "),thumbnail:fh(t.id),watchUrl:ph(t.id)}}const Ar=H([t=>t.radio.stations],t=>t.map(e=>Da(e,!0))),jv=(t,e)=>t.length===e.length&&t.every((r,s)=>r===e[s]),mh=H([Ar],t=>t.filter(e=>e.favorite).map(e=>e.ref),{memoizeOptions:{resultEqualityCheck:jv}}),Uv=H([Ar],t=>{const e=t.filter(s=>s.favorite),r=t.filter(s=>!s.favorite);return{favorites:e,others:r,context:{kind:"list",refs:[...e,...r].map(s=>s.ref)}}}),gh=H([t=>t.radio.found,Ar],(t,e)=>{const r=new Map;for(const s of Object.values(t)){const i=Da(s,!1);r.set(i.ref,i)}for(const s of e)r.set(s.ref,s);return r}),Er=H([t=>t.videos.videos],t=>t.map(Vv).reverse()),vh=H([t=>t.library.tracks.entities,gh,Er],(t,e,r)=>{const s=new Map(r.map(i=>[i.ref,i]));return i=>{const n=G(i);switch(n?.kind){case"track":{const o=t[n.id];return o&&{kind:"track",track:o}}case"video":{const o=s.get(i);return o&&{kind:"video",video:o}}case"station":{const o=e.get(i);return o&&{kind:"station",station:o}}default:return}}});function ft(t,e){const r=G(e);if(!r)return{available:!1,ref:e,reason:"not-in-library"};if(r.kind==="video"){const i=Er(t).find(n=>n.id===r.id);return i?{available:!0,ref:e,kind:"video",video:i}:{available:!1,ref:e,reason:"video-removed"}}if(r.kind==="track"){const i=t.library.tracks.entities[r.id];if(i)return{available:!0,ref:e,kind:"track",track:i};const{status:n}=t.connection;if(n==="restoring")return{available:!1,ref:e,reason:"loading"};if(n!=="connected")return{available:!1,ref:e,reason:"not-connected"};switch(t.library.scan.status){case"done":return{available:!1,ref:e,reason:"not-in-library"};case"error":return{available:!1,ref:e,reason:"load-failed"};default:return{available:!1,ref:e,reason:"loading"}}}const s=gh(t).get(e);return s?{available:!0,ref:e,kind:"station",station:s}:{available:!1,ref:e,reason:"station-removed"}}function Hv(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}function Ba(t){if(t.available)return t.kind==="track"?{kind:"track",title:t.track.title,subtitle:hh(t.track)}:t.kind==="video"?{kind:"video",title:t.video.title,subtitle:t.video.subtitle}:{kind:"station",title:t.station.name,subtitle:t.station.subtitle}}function rs(t,e){const r=ft(t,e);return r.available&&r.kind==="station"?r.station:void 0}function Na(t,e){const r=ft(t,e);return r.available&&r.kind==="video"?r.video:void 0}const qv={stations:[],found:{},played:[],failed:[],checking:[]};function Xn(t,e){return t.filter(r=>r!==e)}function Gn(t,e){return t.includes(e)?t:[...t,e]}const wh=gt({name:"radio",initialState:qv,reducers:{stationsRestored(t,e){t.stations=e.payload},stationsSynced(t,e){t.stations=e.payload},stationKept(t,e){const r=e.payload;t.stations.some(i=>i.id===r.id||r.directoryId!==void 0&&i.directoryId===r.directoryId)||t.stations.push(r),t.failed=Xn(t.failed,r.id)},stationAdded:{reducer(t,e){t.stations.push(e.payload)},prepare:({name:t,streamUrl:e,isHls:r})=>({payload:{id:Zi(),name:t,streams:[e],isHls:r,source:"link",tags:[],addedAt:Date.now()}})},stationRemoved(t,e){t.stations=t.stations.filter(r=>r.id!==e.payload),delete t.found[e.payload]},stationFavoriteSet(t,e){const r=t.stations.find(s=>s.id===e.payload.id);r&&(e.payload.favorite?r.favorite=!0:delete r.favorite)},directoryStationsFound(t,e){for(const r of e.payload)t.found[r.id]=r},stationPlayed(t,e){t.played=Gn(t.played,e.payload),t.failed=Xn(t.failed,e.payload)},stationFailed(t,e){t.failed=Gn(t.failed,e.payload)},stationCheckStarted(t,e){t.checking=Gn(t.checking,e.payload)},stationCheckEnded(t,e){t.checking=Xn(t.checking,e.payload)}}}),{stationsRestored:yh,stationsSynced:bh,stationKept:Lc,stationAdded:Yv,stationRemoved:Va,stationFavoriteSet:Kv,directoryStationsFound:Ac,stationPlayed:Wv,stationFailed:_h,stationCheckStarted:Xv,stationCheckEnded:Gv}=wh.actions,Jv=wh.reducer;function ln(t,e){return t.radio.stations.find(r=>r.id===e)}function Zv(t,e){const r=G(e);return r?.kind==="station"&&ln(t,r.id)!==void 0}function xh(t,e){return t.radio.checking.includes(e)?"checking":t.radio.failed.includes(e)?"failed":void 0}const Qv={videos:[]},Ch=gt({name:"videos",initialState:Qv,reducers:{videosRestored(t,e){t.videos=e.payload},videosSynced(t,e){t.videos=e.payload},videoAdded:{reducer(t,e){t.videos.some(r=>r.id===e.payload.id)||t.videos.push(e.payload)},prepare:t=>({payload:{...t,addedAt:Date.now()}})},videoRemoved(t,e){t.videos=t.videos.filter(r=>r.id!==e.payload)}}}),{videosRestored:$h,videosSynced:kh,videoAdded:tw,videoRemoved:ja}=Ch.actions,ew=Ch.reducer,Gs={status:"idle",position:0,volume:.8,muted:!1,retried:!1,stationReconnects:0},zt=U("player/play",async({trackId:t,startAt:e},{getState:r,dispatch:s,rejectWithValue:i,requestId:n})=>{const o=r().library.tracks.entities[t];if(!o)return i("unexpected");let a;try{a=await on().resolvePlaybackUrl(o)}catch(l){const d=Lr("Getting a stream link",l);return d==="auth-revoked"&&s(Dt(d)),i(d)}r().player.currentTrackId!==t||r().player.currentStart!==n||(Ia(o),await tt().load(a,e))}),At=U("player/playStation",async({ref:t,retry:e},{getState:r,rejectWithValue:s})=>{const i=rs(r(),t);if(!i)return s("unexpected");const n=e?r().player.stationReconnects%i.streams.length:0;Ia({title:i.name,artist:"Live radio"}),await tt().loadStream(i.streams[n],i.isHls)}),Ve=U("player/playVideo",async({ref:t,startAt:e},{getState:r,rejectWithValue:s})=>{const i=Na(r(),t);if(!i)return s("unexpected");r().player.currentVideoRef===t&&(tt().stop(),Ia({title:i.title,artist:i.artist??i.channel}),await yt().load(i.id,e))}),vi=U("player/playItem",async({ref:t,context:e},{dispatch:r})=>{const s=G(t);s?.kind==="track"?await r(zt({trackId:s.id,context:e})):s?.kind==="station"?await r(At({ref:t,context:e})):s?.kind==="video"&&await r(Ve({ref:t,context:e}))});function Sh(t){const{status:e,startingFrom:r,currentStationRef:s,stationReconnects:i}=t.player;return e==="loading"&&(r!==void 0||s!==void 0&&i>0)}const cn=U("player/giveUpStart",async(t,{getState:e})=>{e().player.currentVideoRef?yt().stop():tt().stop()}),dn=U("player/toggle",async(t,{getState:e,dispatch:r})=>{const{currentTrackId:s,currentStationRef:i,currentVideoRef:n,status:o,position:a}=e().player;if(Sh(e())){await r(cn());return}if(n){o==="playing"||o==="loading"?yt().pause():o==="error"||o==="idle"?await r(Ve({ref:n,startAt:a})):yt().play();return}if(i){o==="playing"||o==="loading"?tt().pause():await r(At({ref:i}));return}s&&(o==="error"||o==="idle"?await r(zt({trackId:s,startAt:a})):await tt().toggle())}),Lh=U("player/pause",async(t,{getState:e,dispatch:r})=>{Sh(e())?await r(cn()):e().player.currentVideoRef?yt().pause():tt().pause()}),Ah=U("player/resume",async(t,{getState:e,dispatch:r})=>{const{currentStationRef:s,currentVideoRef:i,status:n}=e().player;n==="idle"?await r(dn()):i?yt().play():s?await r(At({ref:s})):await tt().play()}),Uo=U("player/seek",async(t,{getState:e,dispatch:r})=>{const{currentStationRef:s,currentVideoRef:i,status:n}=e().player;s||(n==="idle"?r(Js(t)):i?yt().seek(t):tt().seek(t))}),Eh=U("player/setVolume",async t=>{tt().setVolume(t),St("The volume",e=>Fa(e,{volume:t,muted:!1}))}),Th=U("player/toggleMute",async(t,{getState:e})=>{const{muted:r}=e().player;tt().setMuted(!r),St("The volume",async s=>Fa(s,{volume:(await lh(s)).volume,muted:!r}))}),Jn=U("player/recover",async(t,{getState:e,dispatch:r})=>{const{currentTrackId:s,currentStationRef:i,position:n,retried:o}=e().player;if(i){await r(rw(i));return}if(s){if(o){r(Ph());return}on().invalidate(s),await r(zt({trackId:s,startAt:n,retry:!0}))}}),rw=U("player/reconnectStation",async(t,{getState:e,dispatch:r})=>{const s=e().player.stationReconnects,i=Ov(s);if(i===void 0){tt().stop(),r(Ph());return}r(qo()),await new Promise(o=>setTimeout(o,i));const n=e().player;n.currentStationRef!==t||n.status!=="loading"||n.stationReconnects!==s+1||await r(At({ref:t,retry:!0}))});function Zn(t,e){e===null?t.context=void 0:e!==void 0&&(t.context=e)}function Qn(t){if(!(t.currentStationRef!==void 0||t.currentVideoRef!==void 0))return{...Gs,volume:t.volume,muted:t.muted}}const Rh=gt({name:"player",initialState:Gs,reducers:{playbackStatusChanged(t,e){t.status=e.payload,e.payload==="playing"&&(t.startingFrom=void 0,t.error=void 0,t.retried=!1,t.stationReconnects=0)},positionChanged(t,e){t.position=e.payload},durationChanged(t,e){e.payload.trackId===t.currentTrackId&&(t.duration=e.payload.seconds)},volumeChanged(t,e){t.volume=e.payload.volume,t.muted=e.payload.muted},playbackFailed(t){t.status="error",t.error="playback-failed"},itemDurationChanged(t,e){t.currentVideoRef!==void 0&&(t.duration=e.payload)},videoFailed(t,e){t.status="error",t.error=e.payload},stationReconnecting(t){t.status="loading",t.error=void 0,t.stationReconnects+=1},playerRestored(t,e){const{ref:r,context:s,position:i,duration:n}=e.payload,o=G(r);o&&(o.kind==="track"?t.currentTrackId=o.id:o.kind==="station"?t.currentStationRef=r:t.currentVideoRef=r,t.context=s,t.status="idle",t.position=i,t.duration=n)}},extraReducers:t=>{t.addCase(zt.pending,(e,r)=>{const{trackId:s,startAt:i,retry:n,context:o}=r.meta.arg;e.startingFrom=i??0,e.currentStart=r.meta.requestId,s!==e.currentTrackId&&(e.duration=void 0),e.currentTrackId=s,e.currentStationRef=void 0,e.currentVideoRef=void 0,Zn(e,o),e.status="loading",e.position=i??0,e.error=void 0,e.retried=n??!1,e.stationReconnects=0}).addCase(zt.rejected,(e,r)=>{r.meta.arg.trackId!==e.currentTrackId||r.meta.requestId!==e.currentStart||(e.status="error",e.error=r.payload??"unexpected")}).addCase(At.pending,(e,r)=>{const{ref:s,retry:i,context:n}=r.meta.arg;e.startingFrom=0,e.currentStart=r.meta.requestId,e.currentStationRef=s,e.currentTrackId=void 0,e.currentVideoRef=void 0,Zn(e,n),e.status="loading",e.position=0,e.duration=void 0,e.error=void 0,e.retried=!1,i||(e.stationReconnects=0)}).addCase(At.rejected,(e,r)=>{r.meta.arg.ref===e.currentStationRef&&(e.status="error",e.error=r.payload??"unexpected")}).addCase(cn.pending,e=>{e.status="idle",e.startingFrom!==void 0&&(e.position=e.startingFrom),e.startingFrom=void 0,e.currentStart=void 0}).addCase(Ve.pending,(e,r)=>{const{ref:s,startAt:i,context:n}=r.meta.arg;e.startingFrom=i??0,e.currentStart=r.meta.requestId,e.currentVideoRef=s,e.currentTrackId=void 0,e.currentStationRef=void 0,Zn(e,n),e.status="loading",e.position=i??0,e.duration=void 0,e.error=void 0,e.retried=!1,e.stationReconnects=0}).addCase(Ve.rejected,(e,r)=>{r.meta.arg.ref===e.currentVideoRef&&(e.status="error",e.error=r.payload??"unexpected")}).addCase(ja,(e,r)=>an(r.payload)===e.currentVideoRef?{...Gs,volume:e.volume,muted:e.muted}:void 0).addCase(Va,(e,r)=>gs(r.payload)===e.currentStationRef?{...Gs,volume:e.volume,muted:e.muted}:void 0).addCase(ct.fulfilled,Qn).addCase(ct.rejected,Qn).addCase(Dt,Qn)}}),{playbackStatusChanged:ke,positionChanged:Js,durationChanged:Ho,volumeChanged:to,playbackFailed:Ph,stationReconnecting:qo,itemDurationChanged:sw,videoFailed:iw,playerRestored:nw}=Rh.actions,ow=Rh.reducer;function Tr(t){return t.player}function Ua(t){return t.player.currentTrackId}function Rr(t){return t.player.status}function Pr(t){const e=t.player.currentTrackId;return e===void 0?void 0:t.library.tracks.entities[e]}function aw(t){const{currentTrackId:e}=t.player;if(e===void 0||t.library.tracks.entities[e])return!1;const r=Bt(t),{status:s}=t.library.scan;return r!=="disconnected"&&r!=="error"&&(s==="idle"||s==="scanning")}function Mh(t){return t.player.currentStationRef}function Oh(t){const e=t.player.currentStationRef;return e===void 0?void 0:rs(t,e)}function lw(t){return t.player.currentVideoRef}function zh(t){const e=t.player.currentVideoRef;return e===void 0?void 0:Na(t,e)}function Ih(t){const{currentTrackId:e,currentStationRef:r,currentVideoRef:s}=t.player;return e!==void 0||r!==void 0||s!==void 0}const cw=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),wi=zg({sortComparer:(t,e)=>cw.compare(t.path,e.path)}),Ms={tracks:wi.getInitialState(),scan:{status:"idle",listed:0},tags:{}},Kt=U("library/scan",async(t,{dispatch:e,rejectWithValue:r})=>{const s=[];try{await ve("dropbox").listAudioFiles(i=>{const n=i.map(Q1);for(const o of n)s.push(o.id);e(Dh(n))})}catch(i){const n=Lr(`Listing the ${Ae} folder`,i);return n==="auth-revoked"&&e(Dt(n)),r(n)}return s},{condition:(t,{getState:e})=>e().library.scan.status!=="scanning"}),ss=U("library/ensureListed",async(t,{dispatch:e})=>{await e(Kt())},{condition:(t,{getState:e})=>e().library.scan.status==="idle"}),Fh=gt({name:"library",initialState:Ms,reducers:{tracksListed(t,e){const r=e.payload.filter(s=>t.tracks.entities[s.id]?.rev!==s.rev);wi.setMany(t.tracks,r),t.scan.listed+=e.payload.length},tagsRead(t,e){let r=0,s;for(const{id:i,rev:n,outcome:o}of e.payload){const a=t.tracks.entities[i];a?.rev===n&&(tv(a,o),r++,o.status==="failed"&&(s=o.reason??"unexpected"))}r>0&&(t.tags.error=s)},tagRetryRequested(t){for(const e of Object.values(t.tracks.entities))e.tagStatus==="failed"&&(e.tagStatus="pending");t.tags.error=void 0}},extraReducers:t=>{t.addCase(Kt.pending,e=>{e.scan={status:"scanning",listed:0}}).addCase(Kt.fulfilled,(e,r)=>{const s=new Set(r.payload);wi.removeMany(e.tracks,e.tracks.ids.filter(i=>!s.has(i))),e.scan.status="done"}).addCase(Kt.rejected,(e,r)=>{e.scan.status="error",e.scan.error=r.payload??"unexpected"}).addCase(Ho,(e,r)=>{const s=e.tracks.entities[r.payload.trackId];s&&(s.durationSec=r.payload.seconds)}).addCase(ct.fulfilled,()=>Ms).addCase(ct.rejected,()=>Ms).addCase(Dt,()=>Ms)}}),{tracksListed:Dh,tagsRead:Bh,tagRetryRequested:Yo}=Fh.actions,dw=Fh.reducer,Nh=wi.getSelectors(t=>t.library.tracks),fr=Nh.selectAll,uw=Nh.selectTotal;function un(t){return t.library.scan}function hw(t){return t.library.tags.error}const Vh=H([fr],t=>{let e=0,r=0;for(const s of t)s.tagStatus==="pending"?e++:s.tagStatus==="failed"&&r++;return{total:t.length,pending:e,failed:r}}),Ha=H([fr],t=>K1(t)),Wt="favorites";function ws(){return{id:Wt,name:"Favorites",createdAt:0,entries:[]}}function It(t){return t.id===Wt}function mr(t,e){return t.entries.some(r=>r.ref===e)}function ys(t){return!Kr(t)}function pw(t,e){return!ys(e.ref)||mr(t,e.ref)?!1:(It(t)?t.entries.unshift(e):t.entries.push(e),!0)}function fw(t,e){const r=t.entries.findIndex(s=>s.ref===e);return r===-1?!1:(t.entries.splice(r,1),!0)}function mw(t){const e={tracks:0,videos:0};for(const r of t.entries)r.snapshot.kind==="video"?e.videos++:e.tracks++;return e}function qa(t){const{tracks:e,videos:r}=mw(t),s=[];return e>0&&s.push(`${e.toLocaleString()} ${e===1?"track":"tracks"}`),r>0&&s.push(`${r.toLocaleString()} ${r===1?"video":"videos"}`),s.length>0?s.join(" · "):"Empty"}function jh(t){return le(t).replace(/\s+/g," ").trim()}function hn(t){return(t.artist?jh(t.artist):"")||void 0}function Uh(t){return jh(t.album??t.folder.slice(t.folder.lastIndexOf("/")+1))}const Hh=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function gw(t,e,r){const s=new Map;for(const n of t){if(hn(n)!==e)continue;const o=Uh(n);let a=s.get(o);a||(a={key:o,name:n.album??n.folder.slice(n.folder.lastIndexOf("/")+1),tracks:[]},s.set(o,a)),a.tracks.push(n),n.year!==void 0&&(a.year===void 0||n.year>a.year)&&(a.year=n.year)}const i=[...s.values()];for(const n of i)n.tracks.sort((o,a)=>Hh.compare(o.folderKey,a.folderKey)||nh(o,a));return i.sort((n,o)=>{const a=n.key===r,l=o.key===r;return a!==l?a?-1:1:vw(n,o)})}function vw(t,e){return t.year!==e.year?t.year===void 0?1:e.year===void 0?-1:e.year-t.year:Hh.compare(t.name,e.name)}const ww={playlists:[ws()]},pn=80,qh=gt({name:"playlists",initialState:ww,reducers:{playlistsRestored(t,e){const r=e.payload.find(s=>s.id===Wt)??ws();t.playlists=[r,...e.payload.filter(s=>s!==r)]},playlistsSynced(t,e){t.playlists=e.payload},playlistCreated(t,e){t.playlists.some(r=>r.id===e.payload.id)||t.playlists.push(e.payload)},playlistRenamed(t,e){const r=t.playlists.find(i=>i.id===e.payload.id),s=e.payload.name.trim().slice(0,pn);r&&!It(r)&&s&&(r.name=s)},playlistDeleted(t,e){t.playlists=t.playlists.filter(r=>r.id!==e.payload||It(r))},entryAdded(t,e){const r=t.playlists.find(s=>s.id===e.payload.playlistId);r&&pw(r,e.payload.entry)},entryRemoved(t,e){const r=t.playlists.find(s=>s.id===e.payload.playlistId);r&&fw(r,e.payload.ref)},snapshotsRefreshed(t,e){const r=new Map(e.payload.map(({ref:s,snapshot:i})=>[s,i]));for(const s of t.playlists)for(const i of s.entries){const n=r.get(i.ref);n&&!$w(i.snapshot,n)&&(i.snapshot=n)}}}}),{playlistsRestored:Yh,playlistsSynced:Kh,playlistCreated:yw,playlistRenamed:bw,playlistDeleted:_w,entryAdded:xw,entryRemoved:Wh,snapshotsRefreshed:Xh}=qh.actions,Cw=qh.reducer;function $w(t,e){return t.kind===e.kind&&t.title===e.title&&t.subtitle===e.subtitle}function Gh({playlistId:t,ref:e}){return(r,s)=>{const i=ce(s(),t);if(!i)return;if(mr(i,e)){r(Wh({playlistId:t,ref:e}));return}const n=ys(e)?Ba(ft(s(),e)):void 0;n&&r(xw({playlistId:t,entry:{ref:e,addedAt:Date.now(),snapshot:n}}))}}function Jh({name:t,ref:e}){return(r,s)=>{const i=t.trim().slice(0,pn);if(!i)return;const n=[],o=e!==void 0&&ys(e)?Ba(ft(s(),e)):void 0;e!==void 0&&o&&n.push({ref:e,addedAt:Date.now(),snapshot:o});const a=Zi();return r(yw({id:a,name:i,createdAt:Date.now(),entries:n})),a}}function Mr(t){return t.playlists.playlists}function ce(t,e){return e===void 0?void 0:t.playlists.playlists.find(r=>r.id===e)}function Zh(t){return ce(t,Wt)??t.playlists.playlists[0]}function kw(t){const e=new Set,r=[];for(const s of t.playlists.playlists)for(const{ref:i}of s.entries){if(e.has(i))continue;e.add(i);const n=Ba(ft(t,i));n&&r.push({ref:i,snapshot:n})}return r}const is=1e3;function Sw(t,e){const r=t.at(-1),s=r?Math.max(e.playedAt,r.playedAt+1):e.playedAt;return[...t,{ref:e.ref,playedAt:s}].slice(-is)}async function Lw(t){return(await t.getAll("plays")).flatMap(r=>Qh(r)??[]).slice(-is)}function Qh(t){if(typeof t!="object"||t===null)return;const{ref:e,playedAt:r}=t;if(!(typeof e!="string"||G(e)===void 0||typeof r!="number"||!Number.isFinite(r)))return{ref:e,playedAt:r}}function Aw(t,e,r){return sn(t,"plays",e,r,s=>s.playedAt)}const Ew={plays:[]},tp=gt({name:"recent",initialState:Ew,reducers:{playsRestored(t,e){t.plays=e.payload},playsSynced(t,e){t.plays=e.payload},listeningStarted(t,e){t.current={...e.payload,counted:!1}},playCounted(t){const{current:e}=t;!e||e.counted||(t.plays=Sw(t.plays,{ref:e.ref,playedAt:e.startedAt}),e.startedAt=t.plays[t.plays.length-1].playedAt,e.counted=!0)},recentCleared(t){t.plays=[]}},extraReducers:t=>{const e=r=>{const s=r.current&&G(r.current.ref)?.kind;r.current&&s!=="station"&&s!=="video"&&(r.current=void 0)};t.addCase(ct.fulfilled,e).addCase(ct.rejected,e).addCase(Dt,e)}}),{playsRestored:ep,playsSynced:rp,listeningStarted:Tw,playCounted:Rw,recentCleared:sp}=tp.actions,Pw=tp.reducer;function Ec(t){return`${t.playedAt}:${t.ref}`}const Ya=H([t=>t.recent.plays,t=>t.recent.current,vh],(t,e,r)=>{const s=e&&!e.counted?e:void 0,i=new Map;for(const a of t)Kr(a.ref)&&i.set(a.ref,a.playedAt);s&&Kr(s.ref)&&i.set(s.ref,s.startedAt);const n=[];for(const a of t){if(Kr(a.ref)&&i.get(a.ref)!==a.playedAt)continue;const l=r(a.ref);if(!l)continue;const d=e?.counted===!0&&e.startedAt===a.playedAt&&e.ref===a.ref;n.push({key:Ec(a),ref:a.ref,playedAt:a.playedAt,current:d,...l})}const o=s&&r(s.ref);return s&&o&&n.push({key:Ec({ref:s.ref,playedAt:s.startedAt}),ref:s.ref,playedAt:s.startedAt,current:!0,...o}),n});function ip(t){return t.recent.plays.length>0&&t.connection.status==="connected"&&t.library.scan.status!=="done"}function np(t){return t.recent.plays.length}const je=[],we=H([Pr,zh,Oh],(t,e,r)=>t?{kind:"track",track:t}:e?{kind:"video",video:e}:r&&{kind:"station",station:r});function Mw(t){switch(t.kind){case"track":return Lt(t.track.id);case"video":return t.video.ref;case"station":return t.station.ref}}const Ow=H([Pr],t=>t&&hn(t)),zw=H([Pr],t=>t&&Uh(t)),Iw=H([Ha,t=>Pr(t)?.folderKey],(t,e)=>e===void 0?je:t.nodes.get(e)?.tracks??je),Fw=H([fr,Ow,zw],(t,e,r)=>e===void 0?je:gw(t,e,r??"")),Dw=H([Er,we],(t,e)=>e?.kind==="video"?t.filter(r=>r.channel===e.video.channel&&r.ref!==e.video.ref):je),Bw=H([Mr,we],(t,e)=>{if(!e)return je;const r=Mw(e);return t.filter(s=>!It(s)&&mr(s,r))});function op(t,e){switch(t.by){case"artist":return(e.kind==="track"?hn(e.track):void 0)===t.key;case"channel":return e.kind==="video"&&e.video.channel===t.key;case"country":return e.kind==="station"&&e.station.country===t.key}}function Nw(t){const e=hn({artist:t});return e===void 0||t===void 0?void 0:{by:"artist",key:e,label:t}}function ap(t){switch(t.kind){case"track":return Nw(t.track.artist);case"video":return{by:"channel",key:t.video.channel,label:t.video.channel};case"station":return}}const lp=H([we],t=>{if(t?.kind!=="station")return t&&ap(t);const{country:e}=t.station;return e===void 0?void 0:{by:"country",key:e,label:vs(e)}}),cp=H([we],t=>t&&ap(t)),Vw=H([Ya,lp],(t,e)=>e===void 0?je:t.filter(r=>op(e,r)));function dp(t){return Zh(t).entries}const jw=H([dp,cp,vh],(t,e,r)=>e===void 0?je:t.filter(s=>{const i=r(s.ref);return i!==void 0&&op(e,i)})),Uw={corner:"bottom",closed:!1},up=U("playerBox/close",async(t,{getState:e,dispatch:r})=>{const{status:s}=e().player;(s==="playing"||s==="loading")&&await r(Lh())}),hp=gt({name:"playerBox",initialState:Uw,reducers:{boxCornerRestored(t,e){t.corner=e.payload},boxMoved(t,e){t.corner=e.payload}},extraReducers:t=>{t.addCase(up.pending,e=>{e.closed=!0}).addCase(ke,(e,r)=>{r.payload==="playing"&&(e.closed=!1)}).addMatcher(wt(zt.pending,At.pending,Ve.pending,dn.pending,Ah.pending),e=>{e.closed=!1})}}),{boxCornerRestored:pp,boxMoved:Ka}=hp.actions,Hw=hp.reducer;function qw(t){return t.playerBox.corner}function Yw(t){return!t.playerBox.closed&&we(t)!==void 0}const fp=gt({name:"saved",initialState:{restored:!1},reducers:{savedDataRestored(t){t.restored=!0}}}),{savedDataRestored:Kw}=fp.actions,Ww=fp.reducer,Xw=t=>t.saved.restored,Tc={open:!1,query:""},mp=gt({name:"search",initialState:Tc,reducers:{searchOpened(t){t.open=!0},searchQueryChanged(t,e){t.query=e.payload},searchClosed(){return Tc}}}),{searchOpened:Gw,searchQueryChanged:Jw,searchClosed:gp}=mp.actions,Zw=mp.reducer;function vp(t){return t.search.open}function Qw(t){return t.search.query}const Rc={status:"off"},wp=gt({name:"sync",initialState:Rc,reducers:{syncStarted:()=>({status:"syncing"}),syncStopped:()=>Rc,syncSucceeded:(t,e)=>{t.status!=="off"&&(t.status="synced",t.lastSyncedAt=e.payload)},syncFailed:t=>{t.status!=="off"&&(t.status="failed")}}}),{syncStarted:t3,syncStopped:e3,syncSucceeded:r3,syncFailed:s3}=wp.actions,i3=wp.reducer,yp=Pt("sync/requested");function n3(t){return t.sync}const bp=gt({name:"ui",initialState:{},reducers:{sheetOpened(t,e){t.sheet=e.payload},sheetClosed(t){t.sheet=void 0},pageTitleShown(t,e){const{owner:r,text:s,back:i}=e.payload,n=t.pageTitle;n?.owner===r&&n.text===s&&n.back?.label===i?.label&&n.back?.path===i?.path||(t.pageTitle=e.payload)},pageTitleGone(t,e){t.pageTitle?.owner===e.payload&&(t.pageTitle=void 0)}}}),{sheetOpened:Tt,sheetClosed:ne,pageTitleShown:o3,pageTitleGone:a3}=bp.actions,l3=bp.reducer;function Pc(t){return t.ui.sheet}function c3(t){return t.ui.pageTitle}const w=cg({reducer:{appUpdate:Y1,connection:F1,library:dw,player:ow,playerBox:Hw,playlists:Cw,radio:Jv,recent:Pw,saved:Ww,search:Zw,sync:i3,ui:l3,videos:ew},middleware:t=>t().prepend(lt.middleware)}),d3=1800*1e3;function u3(){const t=()=>{document.visibilityState==="visible"&&w.dispatch(or())};w.dispatch(or()),document.addEventListener("visibilitychange",t),addEventListener("focus",t),setInterval(t,d3)}const Ko=128,h3=new TextDecoder("windows-1252");function Os(t,e,r){const s=t.subarray(e,e+r),i=s.indexOf(0);return h3.decode(i===-1?s:s.subarray(0,i)).replace(/\s+/g," ").trim()||void 0}function p3(t){if(t.length!==Ko||t[0]!==84||t[1]!==65||t[2]!==71)return;const e=Os(t,3,30),r=Os(t,33,30),s=Os(t,63,30);if(!e&&!r&&!s)return;const i=Number(Os(t,93,4)),n=t[125]===0&&t[126]!==0?t[126]:void 0;return{title:e,artist:r,album:s,year:Number.isInteger(i)&&i>0?i:void 0,trackNo:n}}const f3=4,_p=4,m3={1:[0,32,64,96,128,160,192,224,256,288,320,352,384,416,448],2:[0,32,48,56,64,80,96,112,128,160,192,224,256,320,384],3:[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320]},Mc=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],g3={1:[0,32,48,56,64,80,96,112,128,144,160,176,192,224,256],2:Mc,3:Mc},v3={1:[44100,48e3,32e3],2:[22050,24e3,16e3],2.5:[11025,12e3,8e3]};function w3(t,e){for(let r=Math.max(0,e);r+_p<=t.length;r++)if(y3(t,r))return r}function y3(t,e){const r=Oc(t,e);if(!r)return!1;let s=e+r.frameBytes;for(let i=1;i<f3;i++){const n=Oc(t,s);if(!n||n.version!==r.version||n.layer!==r.layer||n.sampleRate!==r.sampleRate)return!1;s+=n.frameBytes}return!0}function Oc(t,e){if(e+_p>t.length||t[e]!==255||(t[e+1]&224)!==224)return;const r=t[e+1]>>3&3,s=t[e+1]>>1&3,i=t[e+2]>>4,n=t[e+2]>>2&3,o=t[e+2]>>1&1;if(r===1||s===0||i===0||i===15||n===3)return;const a=r===3?1:r===2?2:2.5,l=4-s,d=(a===1?m3:g3)[l][i]*1e3,h=v3[a][n];return{version:a,layer:l,sampleRate:h,frameBytes:b3(a,l,d,h,o)}}function b3(t,e,r,s,i){return e===1?(Math.floor(12*r/s)+i)*4:Math.floor((e===3&&t!==1?72:144)*r/s)+i}const _3=64*1024,x3=4*1024,C3=2*1024*1024,zc=10,$3=10,k3=16;function xp(t){if(t.length<zc||t[0]!==73||t[1]!==68||t[2]!==51||((t[6]|t[7]|t[8]|t[9])&128)!==0)return;const e=t[6]<<21|t[7]<<14|t[8]<<7|t[9],r=(t[5]&k3)===0?0:$3;return zc+e+r}async function S3(t,e){if(e<=0)return{status:"missing"};let r=await t(0,Math.min(_3,e));const s=xp(r);if(s!==void 0){const n=Math.min(s+x3,e);if(n>C3)return{status:"missing"};r.length<n&&(r=$p(r,await t(r.length,n)))}let i=await L3(r,s,e);if(!R3(i)&&e>=Ko){const n=p3(await t(e-Ko,e));n&&(i={...i,...Cp(n)})}return i&&Object.keys(i).length>0?{status:"read",tags:i}:{status:"missing"}}async function L3(t,e,r){const s=e??0,i=e===void 0?0:A3(t,e),n=i-s,o=n>0?$p(t.subarray(0,s),t.subarray(i)):t,a=await Ic(o,r-n);if(a)return Fc(a,E3(a.format,t.length-i,r-i));if(e===void 0)return;const l=await Ic(t.subarray(0,e),e);return l?Fc(l,0):void 0}function A3(t,e){return xp(t.subarray(e))!==void 0?e:w3(t,e)??e}async function Ic(t,e){try{const{parseBuffer:r}=await oh(async()=>{const{parseBuffer:s}=await import("./core-CTIvGdgJ.js").then(i=>i.ax);return{parseBuffer:s}},[]);return await r(t,{mimeType:"audio/mpeg",size:e},{skipCovers:!0,skipPostHeaders:!0})}catch{return}}function Fc(t,e){const{common:r}=t,s=Math.floor(e);return Cp({title:Ur(r.title),artist:Ur(r.artist)??Ur(r.albumartist),album:Ur(r.album),genre:Ur(r.genre?.[0]),trackNo:T3(r.track.no),year:Dc(r.year)??Dc(Number(r.date?.slice(0,4))),durationSec:s>0?s:void 0})}function E3(t,e,r){const{duration:s,bitrate:i,codecProfile:n}=t;if(s===void 0||!Number.isFinite(s))return 0;if(n?.startsWith("V")||!i||i<=0)return s;const o=Math.max(0,e)*8/i;return Math.abs(s-o)<=Math.max(1,o*.05)?Math.max(0,r)*8/i:s}function Ur(t){return t?.replace(/[\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim()||void 0}function T3(t){return t!=null&&Number.isInteger(t)&&t>0?t:void 0}function Dc(t){return t!==void 0&&Number.isInteger(t)&&t>=1e3&&t<=2999?t:void 0}function R3(t){return t!==void 0&&(t.title!==void 0||t.artist!==void 0||t.album!==void 0)}function Cp(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function $p(t,e){const r=new Uint8Array(t.length+e.length);return r.set(t),r.set(e,t.length),r}const Bc=3,Zs="tags",P3=1;function lr(t,e){return`${t}:${e}`}function kp(t){return`musicon-tags:${t}`}async function M3(t){const e=await Gu(kp(t),P3,{upgrade(r){r.createObjectStore(Zs)}});return new z3(e)}function O3(t){return g1(kp(t))}const Nc={get:async()=>new Map,put:async()=>{},retain:async()=>{},close:()=>{}};class z3{constructor(e){this._db=e}async get(e){const r=new Map;if(e.length===0)return r;const s=this._db.transaction(Zs),i=await Promise.all(e.map(n=>s.store.get(n)));return await s.done,e.forEach((n,o)=>{const a=i[o];a?.parser===Bc&&r.set(n,a.outcome)}),r}async put(e){if(e.length===0)return;const r=this._db.transaction(Zs,"readwrite");for(const[s,i]of e){const n={parser:Bc,outcome:i};r.store.put(n,s)}await r.done}async retain(e){const r=this._db.transaction(Zs,"readwrite");for(let s=await r.store.openKeyCursor();s;s=await s.continue())e.has(String(s.key))||r.store.delete(s.key);await r.done}close(){this._db.close()}}class I3{constructor(e){this._waiting=[],this._known=new Set,this._running=0,this._results=[],this._generation=0,this._options=e}get size(){return this._waiting.length+this._running}enqueue(e){for(const r of e){const s=lr(r.id,r.rev);this._known.has(s)||(this._known.add(s),this._waiting.push(r))}this._pump()}prioritize(e){const r=this._waiting.findIndex(s=>s.id===e);r>0&&this._waiting.unshift(...this._waiting.splice(r,1))}reset(){this._generation++,this._waiting.length=0,this._known.clear(),this._results=[],this._running=0,clearTimeout(this._timer),this._timer=void 0}_pump(){for(;this._running<this._options.concurrency;){const e=this._waiting.shift();if(!e)return;this._running++,this._run(e,this._generation)}}async _run(e,r){let s;try{s=await this._options.read(e)}catch(i){s={status:"failed",reason:se(i)?i.code:"unexpected"}}r===this._generation&&(this._running--,this._known.delete(lr(e.id,e.rev)),this._results.push({id:e.id,rev:e.rev,outcome:s}),this._pump(),this._scheduleFlush())}_scheduleFlush(){if(this._running===0&&this._waiting.length===0){this._flush();return}this._timer??=setTimeout(()=>this._flush(),this._options.flushMs)}_flush(){if(clearTimeout(this._timer),this._timer=void 0,this._results.length===0)return;const e=this._results;this._results=[];try{this._options.deliver(e)}catch(r){X.error("Handing over tag results failed.",{message:r instanceof Error?r.message:String(r)})}}}const F3=4,D3=250;class B3{constructor(e){this._generation=0,this._deps=e,this._queue=new I3({concurrency:F3,flushMs:D3,read:e.read,deliver:r=>{e.deliver(r),this._remember(r)}})}setAccount(e){e!==this._accountId&&(this._drop(),this._accountId=e)}async handleListed(e){if(e.length===0)return;const r=this._generation,i=await(await this._openCache()).get(e.map(a=>lr(a.id,a.rev))).catch(()=>new Map);if(r!==this._generation)return;const n=[],o=[];for(const a of e){const l=i.get(lr(a.id,a.rev));l?n.push({id:a.id,rev:a.rev,outcome:l}):o.push(a)}n.length>0&&this._deps.deliver(n),this._queue.enqueue(o)}prioritize(e){this._queue.prioritize(e)}async prune(e){try{await(await this._openCache()).retain(e)}catch(r){X.warn("Pruning the tag cache failed.",{message:zs(r)})}}stop(){this._drop()}async forget(){const e=this._accountId;if(this._drop(),this._accountId=void 0,!!e)try{await this._deps.deleteCache(e)}catch(r){X.warn("Deleting the tag cache failed.",{message:zs(r)})}}_drop(){this._generation++,this._queue.reset();const e=this._cache;this._cache=void 0,e?.then(r=>r.close())}_openCache(){const e=this._accountId;return e?(this._cache??=this._deps.openCache(e).catch(r=>(X.warn("Tags can't be kept between visits: the browser's storage isn't available.",{message:zs(r)}),Nc)),this._cache):Promise.resolve(Nc)}async _remember(e){const r=[];for(const{id:s,rev:i,outcome:n}of e)n.status!=="failed"&&r.push([lr(s,i),n]);try{await(await this._openCache()).put(r)}catch(s){X.warn("Saving tags to the cache failed.",{message:zs(s)})}}}function zs(t){return t instanceof Error?t.message:String(t)}const Vc=new Set;function N3(t,e){Vc.has(t)||(Vc.add(t),X.warn("Reading a file's tags failed; the files that fail the same way are not logged again.",{code:t,message:e instanceof Error?e.message:String(e)}))}async function V3(t){try{return await S3((e,r)=>ve("dropbox").readRange(t.id,e,r),t.size)}catch(e){const r=se(e)?e.code:"unexpected";return N3(r,e),r==="auth-revoked"&&w.getState().connection.status==="connected"&&w.dispatch(Dt(r)),{status:"failed",reason:r}}}function jc(t){return t.filter(e=>e.tagStatus==="pending").map(e=>({id:e.id,rev:e.rev,size:e.size}))}function j3(){const t=lt.startListening.withTypes(),e=new B3({openCache:M3,deleteCache:O3,read:V3,deliver:r=>w.dispatch(Bh(r))});e.setAccount(w.getState().connection.account?.accountId),t({actionCreator:nr.fulfilled,effect:r=>e.setAccount(r.payload?.accountId)}),t({actionCreator:Me.fulfilled,effect:r=>e.setAccount(r.payload.accountId)}),t({actionCreator:Dh,effect:(r,s)=>{const{entities:i}=s.getState().library.tracks,n=r.payload.flatMap(o=>i[o.id]??[]);e.handleListed(jc(n))}}),t({actionCreator:Kt.fulfilled,effect:(r,s)=>{const i=s.getState();e.prune(new Set(fr(i).map(n=>lr(n.id,n.rev)))),Vh(i).failed>0&&s.dispatch(Yo())}}),t({actionCreator:Yo,effect:(r,s)=>void e.handleListed(jc(fr(s.getState())))}),t({actionCreator:zt.pending,effect:r=>e.prioritize(r.meta.arg.trackId)}),t({actionCreator:ct.pending,effect:()=>void e.forget()}),t({actionCreator:Dt,effect:()=>e.stop()})}const U3=3,H3=H([Ha,Pr],(t,e)=>{if(!e)return{};const r=t.nodes.get(e.folderKey)?.tracks??[],s=r.findIndex(i=>i.id===e.id);return s===-1?{}:{previous:r[s-1],next:r[s+1]}});function q3(t){const{currentTrackId:e,currentStationRef:r,currentVideoRef:s}=t.player;return e===void 0?r??s:Lt(e)}function Y3(t){const{context:e}=t.player;if(e)return e.kind==="list"?e.refs:ce(t,e.playlistId)?.entries.map(r=>r.ref)}function Sp(t){const e=q3(t);if(e===void 0)return{};const r=Y3(t),s=r?.indexOf(e)??-1;if(r&&s!==-1){const o=a=>ft(t,a).available;return{previous:r.slice(0,s).reverse().find(o),next:r.slice(s+1).find(o)}}const{previous:i,next:n}=H3(t);return{previous:i&&Lt(i.id),next:n&&Lt(n.id)}}let Is={};function Or(t){const e=Sp(t);return(e.previous!==Is.previous||e.next!==Is.next)&&(Is=e),Is}async function Uc(t){const{next:e}=Or(t),r=e===void 0?void 0:G(e),s=r?.kind==="track"?t.library.tracks.entities[r.id]:void 0;if(s)try{await on().resolvePlaybackUrl(s)}catch(i){X.warn("The next track’s link could not be fetched ahead",{reason:i instanceof Error?i.name:String(i)})}}function K3(t,e){return t.player.status==="playing"&&Hc(t)!==Hc(e)}function Hc(t){const{next:e}=Sp(t),r=e===void 0?void 0:G(e),s=r?.kind==="track"?t.library.tracks.entities[r.id]?.rev:void 0;return s===void 0?e:`${e}@${s}`}const ns=U("player/next",async(t,{getState:e,dispatch:r})=>{const{next:s}=Or(e());s&&await r(vi({ref:s}))}),fn=U("player/previous",async(t,{getState:e,dispatch:r})=>{const s=e(),{previous:i}=Or(s);if(s.player.currentStationRef){i&&await r(vi({ref:i}));return}const{position:n,status:o,currentVideoRef:a}=s.player;if(i&&n<=U3){await r(vi({ref:i}));return}if(a){const d=yt();d.seek(0),o==="ended"&&d.play();return}const l=tt();l.seek(0),o==="ended"&&await l.play()}),W3="input, textarea, select, button, a, [role=button], [contenteditable], wa-input, wa-slider, wa-button, wa-radio-group";function X3(t){document.addEventListener("keydown",e=>{if(e.key!==" "||e.repeat||!t.hasTrack())return;const r=e.composedPath()[0];r instanceof Element&&r.closest(W3)||(e.preventDefault(),t.toggle())})}const G3={unavailable:"video-unavailable","embedding-blocked":"video-embedding-blocked","playback-failed":"playback-failed"};function J3(t){const e=lt.startListening.withTypes(),r=()=>w.getState().player.currentVideoRef===void 0;Rv({statusChanged:i=>{r()&&w.dispatch(ke(i))},positionChanged:i=>{r()&&w.dispatch(Js(i))},durationChanged:i=>{const{currentTrackId:n}=w.getState().player;n&&w.dispatch(Ho({trackId:n,seconds:i}))},volumeChanged:(i,n)=>w.dispatch(to({volume:i,muted:n})),failed:()=>{r()&&w.dispatch(Jn())}},t,{statusChanged:i=>w.dispatch(ke(i)),positionChanged:i=>w.dispatch(Js(i)),durationChanged:i=>w.dispatch(sw(i)),failed:i=>w.dispatch(iw(G3[i]))}),w.dispatch(to(t)),yt().setVolume(t.volume,t.muted),e({actionCreator:to,effect:i=>yt().setVolume(i.payload.volume,i.payload.muted)}),e({actionCreator:ja,effect:(i,n)=>{n.getOriginalState().player.currentVideoRef===an(i.payload)&&yt().stop()}}),e({matcher:wt(zt.pending,At.pending),effect:()=>yt().stop()});const s={play:()=>void w.dispatch(Ah()),pause:()=>void w.dispatch(Lh()),seekTo:i=>void w.dispatch(Uo(i)),previous:()=>void w.dispatch(fn()),next:()=>void w.dispatch(ns())};Cc(s),e({matcher:wt(ke,Ho,Uo.fulfilled,cn.fulfilled),effect:()=>sv(w.getState().player)}),X3({hasTrack:()=>Ih(w.getState()),toggle:()=>void w.dispatch(dn())}),e({actionCreator:ke,effect:(i,n)=>{i.payload==="playing"&&(Cc(s),Uc(n.getState()))}}),e({predicate:(i,n,o)=>!Js.match(i)&&K3(n,o),effect:(i,n)=>void Uc(n.getState())}),e({actionCreator:ke,effect:(i,n)=>{i.payload==="ended"&&(n.getState().player.currentStationRef?w.dispatch(Jn()):w.dispatch(ns()))}}),e({matcher:wt(At.pending,ke,qo),effect:async(i,n)=>{if(n.cancelActiveListeners(),qo.match(i))return;const o=l=>l.player.currentStationRef!==void 0&&l.player.status==="loading";if(!o(n.getState()))return;await n.condition((l,d)=>!o(d),Mv)||w.dispatch(Jn())}}),e({matcher:wt(ct.fulfilled,ct.rejected,Dt),effect:(i,n)=>{const{currentStationRef:o,currentVideoRef:a}=n.getState().player;!o&&!a&&tt().stop(),on().clear()}})}async function Z3(t){return await t.get("settings","box-corner")==="top"?"top":"bottom"}async function Lp(t,e){await t.put("settings",e,"box-corner")}function Q3(t){const e=lt.startListening.withTypes();w.dispatch(pp(t)),e({actionCreator:Ka,effect:r=>void St("The player box’s corner",s=>Lp(s,r.payload))})}const ty=5;function ey(t){const{currentTrackId:e,currentStationRef:r,currentVideoRef:s,context:i,status:n,position:o,duration:a}=t,l=e===void 0?r??s:Lt(e);if(l===void 0)return;const d=r!==void 0;return{ref:l,...i?{context:i}:{},position:d||n==="ended"?0:o,...!d&&a!==void 0?{duration:a}:{}}}function ry(t,e){return t===void 0||e===void 0?t!==e:t.ref!==e.ref||t.context!==e.context||t.duration!==e.duration||Math.abs(t.position-e.position)>=ty}async function sy(t){const e=await t.get("settings","resume-point");return ny(e)?e:void 0}async function iy(t,e){e===void 0?await t.delete("settings","resume-point"):await t.put("settings",e,"resume-point")}function ny(t){if(typeof t!="object"||t===null)return!1;const{ref:e,context:r,position:s,duration:i}=t;return typeof e=="string"&&G(e)!==void 0&&typeof s=="number"&&Number.isFinite(s)&&s>=0&&(i===void 0||typeof i=="number"&&Number.isFinite(i)&&i>0)&&(r===void 0||oy(r))}function oy(t){if(typeof t!="object"||t===null)return!1;const e=t;return e.kind==="playlist"?typeof e.playlistId=="string":e.kind==="list"&&Array.isArray(e.refs)&&e.refs.every(r=>typeof r=="string")}function ay(t){const e=lt.startListening.withTypes();let r=t&&Ap(w.getState(),t)?t:void 0;r&&w.dispatch(nw(r));const s=n=>{St("Where playback stopped",o=>iy(o,n)),r=n};e({predicate:(n,o,a)=>o.player!==a.player,effect:(n,o)=>{const{player:a}=o.getState(),l=qc(o.getState());(a.status!==o.getOriginalState().player.status||ry(r,l))&&s(l)}});const i=()=>s(qc(w.getState()));addEventListener("pagehide",i),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&i()})}function Ap(t,e){return!Kr(e.ref)||Zv(t,e.ref)}function qc(t){const e=ey(t.player);return e&&Ap(t,e)?e:void 0}async function ly(t){return(await t.getAll("stations")).flatMap(r=>Ep(r)??[]).sort((r,s)=>(r.addedAt??0)-(s.addedAt??0)||r.id.localeCompare(s.id))}function cy(t,e,r){return sn(t,"stations",e,r,s=>s.id)}const te=t=>typeof t=="string"&&t!=="";function Ep(t){if(typeof t!="object"||t===null)return;const{id:e,name:r,streams:s,isHls:i,source:n,directoryId:o,country:a,tags:l,language:d,codec:h,bitrate:u,homepage:v,addedAt:p,favorite:g}=t;if(!(!te(e)||typeof r!="string"||typeof i!="boolean")&&!(!Array.isArray(s)||s.length===0||!s.every(te))&&!(n!=="directory"&&n!=="link")&&!(typeof p!="number"||!Number.isFinite(p)))return{id:e,name:r,streams:s,isHls:i,source:n,...te(o)?{directoryId:o}:{},...te(a)?{country:a}:{},tags:Array.isArray(l)?l.filter(te):[],...te(d)?{language:d}:{},...te(h)?{codec:h}:{},...typeof u=="number"&&u>0?{bitrate:u}:{},...te(v)?{homepage:v}:{},addedAt:p,...g===!0?{favorite:g}:{}}}function dy(t){const e=lt.startListening.withTypes();w.dispatch(yh(t)),e({predicate:(r,s,i)=>s.radio.stations!==i.radio.stations,effect:(r,s)=>{const i=s.getOriginalState().radio.stations,n=s.getState().radio.stations;St("Stations",o=>cy(o,i,n))}}),e({actionCreator:Va,effect:(r,s)=>{s.getOriginalState().player.currentStationRef===gs(r.payload)&&tt().stop()}}),e({predicate:(r,s,i)=>s.player.status!==i.player.status&&s.player.currentStationRef!==void 0,effect:(r,s)=>{const i=s.getState(),{player:n,radio:o}=i,a=G(n.currentStationRef??"");a?.kind==="station"&&(n.status==="playing"?s.dispatch(Wv(a.id)):n.status==="error"&&!o.played.includes(a.id)&&!ln(i,a.id)&&s.dispatch(_h(a.id)))}})}async function uy(t){const r=(await t.getAll("playlists")).flatMap(n=>Tp(n)??[]),s=r.find(n=>n.id===Wt)??ws(),i=r.filter(n=>n!==s).sort((n,o)=>n.createdAt-o.createdAt||n.id.localeCompare(o.id));return[s,...i]}function hy(t,e,r){return sn(t,"playlists",e,r,s=>s.id)}function Tp(t){if(typeof t!="object"||t===null)return;const{id:e,name:r,createdAt:s,entries:i}=t;if(typeof e!="string"||e===""||typeof s!="number"||!Number.isFinite(s)||e!==Wt&&(typeof r!="string"||r.trim()===""))return;const n=new Set,o=[];for(const a of Array.isArray(i)?i:[]){const l=py(a);!l||n.has(l.ref)||(n.add(l.ref),o.push(l))}return{id:e,name:e===Wt?"Favorites":r.trim(),createdAt:s,entries:o}}function py(t){if(typeof t!="object"||t===null)return;const{ref:e,addedAt:r,snapshot:s}=t;if(typeof e!="string"||G(e)===void 0||!ys(e)||typeof r!="number"||!Number.isFinite(r))return;const i=fy(s);return i?{ref:e,addedAt:r,snapshot:i}:void 0}function fy(t){if(typeof t!="object"||t===null)return;const{kind:e,title:r,subtitle:s}=t;if(!(e!=="track"&&e!=="video"||typeof r!="string"||typeof s!="string"))return{kind:e,title:r,subtitle:s}}function my(t){const e=lt.startListening.withTypes();w.dispatch(Yh(t)),e({predicate:(r,s,i)=>s.playlists.playlists!==i.playlists.playlists,effect:(r,s)=>{const i=s.getOriginalState().playlists.playlists,n=s.getState().playlists.playlists;St("Playlists",o=>hy(o,i,n))}}),e({matcher:wt(Kt.fulfilled,Bh),effect:(r,s)=>{const i=kw(s.getState());i.some(({ref:o,snapshot:a})=>s.getState().playlists.playlists.some(l=>l.entries.some(d=>d.ref===o&&(d.snapshot.kind!==a.kind||d.snapshot.title!==a.title||d.snapshot.subtitle!==a.subtitle))))&&s.dispatch(Xh(i))}})}const gy=15,vy=30;class wy{constructor(e){this._events=e}load(e,r,s=gy){this._stopClock(),!(r&&this._session?.itemId===e)&&this._begin(e,s*1e3)}setPlaying(e){const r=this._session;if(r){if(!e){this._stopClock();return}r.finished&&this._begin(r.itemId,r.countAfterMs),this._startClock()}}finish(e){const r=this._session;r&&(this._stopClock(),r.finished=!0,!r.counted&&e!==void 0&&e*1e3<r.countAfterMs&&this._count(r))}reset(){this._stopClock(),this._session=void 0}_begin(e,r){this._session={itemId:e,countAfterMs:r,listenedMs:0,counted:!1,finished:!1},this._events.started(e,Date.now())}_startClock(){const e=this._session;if(!e||e.playingSince!==void 0||(e.playingSince=performance.now(),e.counted))return;const r=Math.max(0,e.countAfterMs-e.listenedMs);e.timer=setTimeout(()=>this._count(e),r)}_stopClock(){const e=this._session;e&&(clearTimeout(e.timer),e.timer=void 0,e.playingSince!==void 0&&(e.listenedMs+=Math.max(0,performance.now()-e.playingSince),e.playingSince=void 0))}_count(e){e!==this._session||e.counted||(e.counted=!0,clearTimeout(e.timer),e.timer=void 0,this._events.counted())}}function yy(t){const e=lt.startListening.withTypes();w.dispatch(ep(t));const r=new wy({started:(s,i)=>w.dispatch(Tw({ref:s,startedAt:i})),counted:()=>w.dispatch(Rw())});e({actionCreator:zt.pending,effect:s=>{const{trackId:i,startAt:n,retry:o}=s.meta.arg;r.load(Lt(i),o===!0||n!==void 0)}}),e({predicate:(s,i,n)=>i.player.status!==n.player.status,effect:(s,i)=>{const{status:n,duration:o,currentStationRef:a}=i.getState().player;n==="ended"&&!a?r.finish(o):r.setPlaying(n==="playing")}}),e({actionCreator:At.pending,effect:s=>{const{ref:i,retry:n}=s.meta.arg;r.load(i,n===!0,vy)}}),e({actionCreator:Ve.pending,effect:s=>{const{ref:i,startAt:n}=s.meta.arg;r.load(i,n!==void 0)}}),e({matcher:wt(ct.fulfilled,ct.rejected,Dt),effect:(s,i)=>{const{currentStationRef:n,currentVideoRef:o}=i.getState().player;!n&&!o&&r.reset()}}),e({predicate:(s,i,n)=>i.recent.plays!==n.recent.plays,effect:(s,i)=>{const n=i.getOriginalState().recent.plays,o=i.getState().recent.plays;St("Recent plays",a=>Aw(a,n,o))}})}async function by(t){return(await t.getAll("videos")).flatMap(r=>Rp(r)??[]).sort((r,s)=>r.addedAt-s.addedAt||r.id.localeCompare(s.id))}function _y(t,e,r){return sn(t,"videos",e,r,s=>s.id)}function Rp(t){if(!xy(t))return;const{id:e,title:r,artist:s,channel:i,addedAt:n}=t;return{id:e,title:r,...s!==void 0?{artist:s}:{},channel:i,addedAt:n}}function xy(t){if(typeof t!="object"||t===null)return!1;const{id:e,title:r,artist:s,channel:i,addedAt:n}=t;return typeof e=="string"&&/^[A-Za-z0-9_-]{11}$/.test(e)&&typeof r=="string"&&r!==""&&(s===void 0||typeof s=="string")&&typeof i=="string"&&typeof n=="number"&&Number.isFinite(n)}function Cy(t){const e=lt.startListening.withTypes();w.dispatch($h(t)),e({predicate:(r,s,i)=>s.videos.videos!==i.videos.videos,effect:(r,s)=>{const i=s.getOriginalState().videos.videos,n=s.getState().videos.videos;St("Videos",o=>_y(o,i,n))}})}const Wa=["playlists","stations","videos","plays","settings"],$y=(t,e)=>{const[r,s]=t.changedAt>e.changedAt?[t,e]:[e,t],i=r.value,n=new Set(i.entries.map(a=>a.ref)),o=[...i.entries,...s.value.entries.filter(a=>!n.has(a.ref))];return It(i)&&o.sort((a,l)=>l.addedAt-a.addedAt),{value:{...i,entries:o},changedAt:r.changedAt}},Fs=(t,e)=>(r,s)=>{const i=t(s);return i!==void 0&&e(i)===r?i:void 0},Yc={theme:t=>t==="system"||t==="dark"||t==="light"?t:void 0,volume:ch,"box-corner":t=>t==="top"||t==="bottom"?t:void 0},Ds={playlists:{kind:"playlists",file:"playlists.json",readValue:Fs(Tp,t=>t.id),combine:$y},stations:{kind:"stations",file:"stations.json",readValue:Fs(Ep,t=>t.id)},videos:{kind:"videos",file:"videos.json",readValue:Fs(Rp,t=>t.id)},plays:{kind:"plays",file:"history.json",readValue:Fs(Qh,Xa),trim:ky},settings:{kind:"settings",file:"settings.json",readValue:(t,e)=>Object.hasOwn(Yc,t)?Yc[t](e):void 0}};function ky(t){if(t.size<=is)return t;const e=[...t].sort(([,r],[,s])=>r.value.playedAt-s.value.playedAt).slice(-is);return new Map(e)}function Xa(t){return String(t.playedAt)}function Bs(t,e){return new Map(t.map(r=>[e(r),r]))}function Sy(t){const e=[...t.values()],r=e.find(i=>i.id===Wt)??ws(),s=e.filter(i=>i!==r).sort((i,n)=>i.createdAt-n.createdAt||i.id.localeCompare(n.id));return[r,...s]}function Ly(t){return[...t.values()].sort((e,r)=>(e.addedAt??0)-(r.addedAt??0)||e.id.localeCompare(r.id))}function Ay(t){return[...t.values()].sort((e,r)=>e.addedAt-r.addedAt||e.id.localeCompare(r.id))}function Ey(t){return[...t.values()].sort((e,r)=>e.playedAt-r.playedAt).slice(-is)}function Ty(t){return new Map(Object.entries(t))}function Ry(t){return new Map([...t].map(([e,r])=>[e,r.value]))}function Pp(){return{playlists:{},stations:{},videos:{},plays:{},settings:{}}}async function Py(t){const e=new Map;for(const r of Wa){const s=await t.loadBase(r);s&&e.set(r,s)}return{bases:e,changes:await t.loadChangeTimes()}}function My(t,e){const r=new Map(t.bases);return{loadBase:async s=>r.get(s),async saveBase(s,i){r.set(s,i),await e.saveBase(s,i)},loadChangeTimes:()=>e.loadChangeTimes(),saveChangeTimes:s=>e.saveChangeTimes(s)}}const Kc="changed",Wc=t=>`base:${t}`;function Mp(t){return{async loadBase(e){return Oy(await(await t()).get("sync",Wc(e)))},async saveBase(e,r){const s={accountId:r.accountId,...r.rev!==void 0?{rev:r.rev}:{},records:Object.fromEntries(r.records)};await(await t()).put("sync",s,Wc(e))},async loadChangeTimes(){return zy(await(await t()).get("sync",Kc))},async saveChangeTimes(e){await(await t()).put("sync",e,Kc)}}}function Oy(t){if(typeof t!="object"||t===null)return;const{accountId:e,rev:r,records:s}=t;if(typeof e!="string"||r!==void 0&&typeof r!="string"||typeof s!="object"||s===null)return;const i=new Map;for(const[n,o]of Object.entries(s)){const{value:a,changedAt:l}=typeof o=="object"&&o!==null?o:{};a!==void 0&&typeof l=="number"&&i.set(n,{value:a,changedAt:l})}return{accountId:e,...r!==void 0?{rev:r}:{},records:i}}function zy(t){const e=Pp();if(typeof t!="object"||t===null)return e;for(const r of Wa){const s=t[r];if(!(typeof s!="object"||s===null))for(const[i,n]of Object.entries(s))typeof n=="number"&&Number.isFinite(n)&&(e[r][i]=n)}return e}async function Iy(){try{const t=await rn(),[e,r,s,i,n,o,a,l]=await Promise.all([uy(t),ly(t),by(t),Lw(t),sy(t),lh(t),Z3(t),Py(Mp(async()=>t))]);return{playlists:e,stations:r,videos:s,plays:i,...n?{resumePoint:n}:{},volume:o,boxCorner:a,sync:l}}catch(t){return X.warn("What this device keeps could not be read; starting without it",{reason:t instanceof Error?t.name:String(t)}),{playlists:[ws()],stations:[],videos:[],plays:[],volume:ah,boxCorner:"bottom",sync:{bases:new Map,changes:Pp()}}}}class Fy{constructor(e,r){this._times=e,this._save=r}note(e,r,s){let i=!1;for(const n of r)this._times[e][n]=s,i=!0;i&&this._save(this._times)}snapshot(e){return{...this._times[e]}}synced(e,r){let s=!1;for(const[i,n]of Object.entries(r))this._times[e][i]===n&&(delete this._times[e][i],s=!0);s&&this._save(this._times)}}function Dy(t,e,r,s){const i=new Map;for(const n of new Set([...t.keys(),...e.keys(),...r.keys()])){const o=By(t.get(n),e.get(n),r.get(n),s);o&&i.set(n,o)}return i}function By(t,e,r,s){return eo(e,r)||eo(e,t)?r:eo(r,t)?e:e?r?!t&&s?s(e,r):e.changedAt>r.changedAt?e:r:e:r}function eo(t,e){return!t||!e?t===e:mn(t.value,e.value)}function ro(t,e){if(t.size!==e.size)return!1;for(const[r,s]of t){const i=e.get(r);if(!i||!mn(s.value,i.value))return!1}return!0}function mn(t,e){return Xc(t)===Xc(e)}function Xc(t){return JSON.stringify(t,(e,r)=>{if(typeof r!="object"||r===null||Array.isArray(r))return r;const s={};for(const i of Object.keys(r).sort())s[i]=r[i];return s})}const Wo=1;class Xo extends Error{constructor(){super(...arguments),this.name="SyncFileError"}}function Ny(t){const e={};for(const r of[...t.keys()].sort())e[r]=t.get(r);return JSON.stringify({format:Wo,records:e})}function Vy(t,e){let r;try{r=JSON.parse(t)}catch(o){throw new Xo("The file isn’t JSON.",{cause:o})}const{format:s,records:i}=typeof r=="object"&&r!==null?r:{};if(s!==Wo)throw new Xo(`The file is in format ${String(s)}, not ${Wo}.`);const n=new Map;if(typeof i!="object"||i===null)return n;for(const[o,a]of Object.entries(i)){if(typeof a!="object"||a===null)continue;const{value:l,changedAt:d}=a;if(typeof d!="number"||!Number.isFinite(d))continue;const h=e(o,l);h!==void 0&&n.set(o,{value:h,changedAt:d})}return n}const jy=2e3,Uy=3,Gc=15e3,Hy=5*6e4;class qy{constructor(e){this._abort=new AbortController,this._queue=Promise.resolve(),this._pending=new Map,this._merged=new Map,this._left=new Set,this._deps=e}get stopped(){return this._abort.signal.aborted}start(){this._watch()}stop(){this._abort.abort();for(const e of this._pending.values())e();this._pending.clear()}changed(e){this.stopped||(this._pending.get(e)?.(),this._pending.set(e,this._deps.schedule(jy,()=>{this._pending.delete(e),this._push(e)})))}flush(){for(const[e,r]of[...this._pending])r(),this._pending.delete(e),this._push(e)}refresh(){this._enqueue(()=>this._refresh()).catch(e=>this._failed(e))}async idle(){let e;do e=this._queue,await e;while(e!==this._queue)}_push(e){this._enqueue(async()=>{if(this.stopped)return;const r=await this._base(e);await this._syncChanged(e,r?.rev,r),this._report()}).catch(r=>this._failed(r))}async _refresh(){if(this.stopped)return;const e=await this._deps.provider.listDataFolder();for(const r of Wa){if(this.stopped)return;try{await this._syncChanged(r,e.revisions.get(Ds[r].file),await this._base(r)),this._left.delete(r)}catch(s){if(!(s instanceof Xo||s instanceof Eo))throw s;X.warn(`Sync left ${Ds[r].file} for now`,{reason:s.message}),this._left.add(r)}}if(!this.stopped)return this._report(),e.cursor}async _syncChanged(e,r,s){if(s&&s.rev===r){const i=this._deps.changes.snapshot(e);if(ro(this._localRecords(e,i,s),s.records)){this._deps.changes.synced(e,i);return}}await this._sync(e,r)}async _sync(e,r){const s=Ds[e];let i=r,n;for(let o=1;;o++){const a=await this._base(e),l=i===void 0?new Map:i===a?.rev?a.records:await this._read(e,i);if(this.stopped)return;const d=i===void 0?void 0:n??a?.records,h=this._deps.changes.snapshot(e),u=this._localRecords(e,h,a),v=[...u].filter(([y,b])=>!d?.has(y)&&l.has(y)&&!mn(b.value,l.get(y)?.value)).map(([y])=>y);let p=Dy(d??new Map,u,l,s.combine);s.trim&&(p=s.trim(p)),this._merged.set(e,p),ro(p,u)||this._deps.adapters[e].apply(Ry(p));let g=i;if(i===void 0?p.size>0:!ro(p,l))try{g=await this._deps.provider.writeDataFile(s.file,Ny(p),i)}catch(y){if(!(y instanceof Eo)||o===Uy)throw y;n=new Map(l);for(const b of v)n.delete(b);i=(await this._deps.provider.listDataFolder()).revisions.get(s.file);continue}await this._deps.store.saveBase(e,{accountId:this._deps.accountId,...g!==void 0?{rev:g}:{},records:p}),this._deps.changes.synced(e,h);return}}_localRecords(e,r,s){const i=this._merged.get(e)??s?.records,n=new Map;for(const[o,a]of this._deps.adapters[e].values())n.set(o,{value:a,changedAt:r[o]??i?.get(o)?.changedAt??0});return n}async _read(e,r){return Vy(await this._deps.provider.readDataFile(r),Ds[e].readValue)}async _base(e){const r=await this._deps.store.loadBase(e);return r?.accountId===this._deps.accountId?r:void 0}async _watch(){const e=this._abort.signal;let r=Gc,s;for(;!this.stopped;)try{if(s??=await this._enqueue(()=>this._refresh()),s===void 0)return;const i=await this._deps.provider.waitForDataChange(s,e);i.changed&&(s=void 0),r=Gc,i.backoffSeconds>0&&await this._deps.sleep(i.backoffSeconds*1e3,e)}catch(i){if(this._failed(i),this.stopped)return;s=void 0,await this._deps.sleep(r,e),r=Math.min(r*2,Hy)}}_enqueue(e){const r=this._queue.then(e);return this._queue=r.catch(()=>{}),r}_report(){this.stopped||(this._left.size>0?this._deps.failed():this._deps.synced())}_failed(e){if(!this.stopped){if(se(e,"auth-revoked")||se(e,"missing-scope")){this.stop(),this._deps.lost(e.code);return}X.warn("Sync with Dropbox failed; it tries again later",{reason:e instanceof Error?e.message:String(e)}),this._deps.failed()}}}function Yy(t,e){const r=lt.startListening.withTypes(),s=Mp(rn),i=My(t,s),n=new Fy(t.changes,u=>void St("What changed since the last sync",()=>s.saveChangeTimes(u)));let o;const a=(u,v)=>{n.note(u,v,Date.now()),o?.changed(u)};Ns("playlists",u=>u.playlists.playlists,u=>u.id,wt(Yh,Kh,Xh),a),Ns("stations",u=>u.radio.stations,u=>u.id,wt(yh,bh),a),Ns("videos",u=>u.videos.videos,u=>u.id,wt($h,kh),a),Ns("plays",u=>u.recent.plays,Xa,wt(ep,rp),a),wf(()=>a("settings",["theme"]));const l={chosen:e};r({actionCreator:Eh.pending,effect:u=>{l.chosen={volume:u.meta.arg,muted:!1},a("settings",["volume"])}}),r({actionCreator:Th.pending,effect:(u,v)=>{l.chosen={volume:l.chosen.volume,muted:!v.getState().player.muted},a("settings",["volume"])}}),r({actionCreator:Ka,effect:()=>a("settings",["box-corner"])});const d=()=>{const{connection:u,saved:v}=w.getState();o||u.status!=="connected"||!u.account||!v.restored||(o=new qy({provider:ve("dropbox"),store:i,changes:n,adapters:Ky(l),accountId:u.account.accountId,lost:p=>w.dispatch(Dt(p)),synced:()=>w.dispatch(r3(Date.now())),failed:()=>w.dispatch(s3()),schedule:(p,g)=>{const y=setTimeout(g,p);return()=>clearTimeout(y)},sleep:(p,g)=>new Promise(y=>{const b=setTimeout(y,p);g.addEventListener("abort",()=>{clearTimeout(b),y()},{once:!0})})}),w.dispatch(t3()),o.start())},h=()=>{o&&(o.stop(),o=void 0,w.dispatch(e3()))};r({predicate:(u,v,p)=>v.connection.status!==p.connection.status||v.saved.restored!==p.saved.restored,effect:(u,v)=>{v.getState().connection.status==="connected"?d():h()}}),d(),r({actionCreator:yp,effect:()=>o?.refresh()}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?o?.refresh():o?.flush()})}function Ns(t,e,r,s,i){lt.startListening.withTypes()({predicate:(n,o,a)=>e(o)!==e(a)&&!s(n),effect:(n,o)=>{const a=new Map(e(o.getOriginalState()).map(u=>[r(u),u])),l=e(o.getState()),d=new Set(l.filter(u=>a.get(r(u))!==u).map(r)),h=new Set(l.map(r));for(const u of a.keys())h.has(u)||d.add(u);i(t,d)}})}function Ky(t){return{playlists:{values:()=>Bs(w.getState().playlists.playlists,e=>e.id),apply:e=>w.dispatch(Kh(Sy(e)))},stations:{values:()=>Bs(w.getState().radio.stations,e=>e.id),apply:e=>w.dispatch(bh(Ly(e)))},videos:{values:()=>Bs(w.getState().videos.videos,e=>e.id),apply:e=>w.dispatch(kh(Ay(e)))},plays:{values:()=>Bs(w.getState().recent.plays,Xa),apply:e=>w.dispatch(rp(Ey(e)))},settings:{values:()=>Ty(Op(t)),apply:e=>Wy(e,t)}}}function Op(t){return{theme:Pd(),volume:t.chosen,"box-corner":w.getState().playerBox.corner}}function Wy(t,e){const r=Op(e),s=t.get("theme");s!==void 0&&s!==r.theme&&yf(s);const i=t.get("volume");i!==void 0&&!mn(i,r.volume)&&(e.chosen=i,tt().setVolume(i.volume),tt().setMuted(i.muted),St("The volume",o=>Fa(o,i)));const n=t.get("box-corner");n!==void 0&&n!==r["box-corner"]&&(w.dispatch(pp(n)),St("The player box’s corner",o=>Lp(o,n)))}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function E(t,e,r){return t?e(t):r?.(t)}class z extends rr{createRenderRoot(){return this}}class x{constructor(e,r){this._host=e,this._selector=r,this.value=r(w.getState()),e.addController(this)}hostConnected(){this.value=this._selector(w.getState()),this._unsubscribe=w.subscribe(()=>{const e=this._selector(w.getState());e!==this.value&&(this.value=e,this._host.requestUpdate())})}hostDisconnected(){this._unsubscribe?.(),this._unsubscribe=void 0}}class gr{constructor(e,r){this._handleChange=s=>{this.matches=s.matches,this._host.requestUpdate()},this._host=e,this._list=matchMedia(r),this.matches=this._list.matches,e.addController(this)}hostConnected(){this.matches=this._list.matches,this._list.addEventListener("change",this._handleChange)}hostDisconnected(){this._list.removeEventListener("change",this._handleChange)}}const bs="(max-width: 719px)",Xy="(orientation: landscape) and (max-height: 500px)";let Jc=0,yi,Zc=!1;function Gy(t){if(!yi||t.target!==document.documentElement)return;const{clientX:e,clientY:r}=t;yi.skipTransition(),t.stopPropagation();const s=document.elementFromPoint(e,r);s instanceof HTMLElement&&s!==document.documentElement&&s.click()}async function Jy(t,e){if(typeof document.startViewTransition!="function"){await e();return}Zc||(document.addEventListener("click",Gy,!0),Zc=!0);const r=document.documentElement,s=++Jc;r.dataset.nav=t;const i=document.startViewTransition(e);yi=i;try{await i.finished}finally{s===Jc&&(delete r.dataset.nav,yi=void 0)}}const Zy=3;async function zp(t){for(let e=0;e<Zy;e++){const r=[...t.querySelectorAll("*")].map(s=>s.updateComplete);await Promise.all(r)}}function Qy(t){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;const e=t.currentTarget.getAttribute("href");e!==null&&(t.preventDefault(),kr(mu(e)))}function Ue(t,e){return c`
        <div class="ms-empty-state rl-column rl-align-center rl-justify-center rl-gap-s rl-text-center rl-height-fill">
            <p>${t}</p>
            ${e?c`<a class="ms-text-link" href=${Rt(Hi(e.section))} @click=${Qy}>${e.label}</a>`:k}
        </div>
    `}var t4=Object.defineProperty,e4=Object.getOwnPropertyDescriptor,Ga=(t,e,r,s)=>{for(var i=s>1?void 0:s?e4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&t4(e,r,i),i};let r4=0,bi=class extends z{constructor(){super(...arguments),this.heading="",this._owner=`page-title-${r4+=1}`}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._show()}disconnectedCallback(){super.disconnectedCallback(),w.dispatch(a3(this._owner))}updated(){this._show()}_show(){w.dispatch(o3({owner:this._owner,text:this.heading,back:this.back}))}render(){return k}};Ga([f({attribute:!1})],bi.prototype,"heading",2);Ga([f({attribute:!1})],bi.prototype,"back",2);bi=Ga([T("ms-page-title")],bi);function Qc(t){return t!==void 0&&t!==k}function Ft({title:t,keepTitle:e=!1,back:r,actions:s,below:i}){const n=e||Qc(s);return c`
        ${e?k:c`<ms-page-title .heading=${t} .back=${r}></ms-page-title>`}
        ${E(n||Qc(i),()=>c`
            <header class="ms-page-header rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">
                ${E(n,()=>c`
                    <div class="ms-page-bar rl-row rl-nowrap rl-gap-s">
                        ${e?c`<h1 class="ms-page-title rl-text-xl rl-font-bold rl-text-truncate rl-width-fill">${t}</h1>`:c`<span class="rl-width-fill"></span>`}
                        ${s??k}
                    </div>
                `)}
                ${i??k}
            </header>
        `)}
    `}function td(){w.getState().search.open||(y0(),w.dispatch(Gw()))}function _i(){w.getState().search.open&&(Sr()?history.back():w.dispatch(gp()))}function s4(){w.getState().search.open&&!Sr()&&w.dispatch(gp())}const os=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,i4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="8 8 224 224" aria-hidden="true"><path d="M166 17.88A112 112 0 1 1 136 9.15V84.62A46 42 0 1 0 166 124Z"></path></svg>`,vr=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>`,n4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>`,Ja=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"></path></svg>`,Za=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"></path></svg>`,o4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path></svg>`,a4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"></path></svg>`,Qa=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`,tl=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>`,Ip=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"></rect><polygon points="10 9 15 12 10 15 10 9"></polygon></svg>`,Fp=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,l4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>`,c4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,Dp=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>`,zr=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`,el=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,oe=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,de=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`,d4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`,wr=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,u4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>`,Bp=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,_s=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,h4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`;var p4=Object.defineProperty,f4=Object.getOwnPropertyDescriptor,gn=(t,e,r,s)=>{for(var i=s>1?void 0:s?f4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&p4(e,r,i),i};const ed=[{page:"library",label:"Library",icon:Qa},{page:"radio",label:"Radio",icon:tl},{page:"youtube",label:"YouTube",icon:Ip},{page:"playlists",label:"Playlists",icon:zr},{page:"player",label:"Player",icon:l4},{page:"add",label:"Add",icon:el}],m4={"ms-tab":!0,"rl-column":!0,"rl-align-center":!0,"rl-gap-xs":!0};let as=class extends z{constructor(){super(...arguments),this.libraryHref=Yr("library"),this.compact=!1,this._playback=new x(this,Rr)}_handleClick(t){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;const e=t.target.closest("a[href]");e&&(t.preventDefault(),kr(mu(e.getAttribute("href")??Rt(Yr("library")))))}render(){return this.compact?c`
                <nav class="ms-tabbar rl-row rl-nowrap" aria-label="Main" @click=${this._handleClick}>
                    ${ed.map(t=>this._renderTab(t))}
                </nav>
            `:c`
                <nav class="ms-rail rl-column rl-align-center rl-gap-m rl-padding-y-m" aria-label="Main" @click=${this._handleClick}>
                    <a class="ms-rail-mark" href=${Rt(this.libraryHref)} aria-label=${cr}>${i4}</a>
                    ${ed.map(t=>this._renderTab(t))}
                </nav>
            `}_renderTab(t){const e=t.page===this.active,r=t.page==="player"&&this._playback.value==="playing";return c`
            <a
                class=${P({...m4,"rl-width-fill":this.compact,"ms-tab--selected":e})}
                href=${Rt(Yr(t.page,this.libraryHref))}
                aria-current=${q(e?"page":void 0)}
            >
                <span class="ms-tab-icon rl-padding-x-l rl-padding-y-xs rl-radius-2xl">
                    ${t.icon}
                    ${E(r,()=>c`<span class="ms-tab-live" role="img" aria-label="Playing"></span>`)}
                </span>
                <span class="ms-tab-label rl-text-s">${t.label}</span>
            </a>
        `}};gn([f({attribute:!1})],as.prototype,"active",2);gn([f({attribute:"library-href"})],as.prototype,"libraryHref",2);gn([f({type:Boolean})],as.prototype,"compact",2);as=gn([T("ms-tab-bar")],as);var g4=Object.getOwnPropertyDescriptor,v4=(t,e,r,s)=>{for(var i=s>1?void 0:s?g4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=o(i)||i);return i};const w4={"not-configured":"The Dropbox app key is missing from this build.","access-denied":"Dropbox access wasn’t granted. Connect again whenever you’re ready.","state-mismatch":"That Dropbox sign-in didn’t start in this tab, or it was already used. Connect again.","missing-code":"Dropbox sent the browser back without a sign-in code. Connect again.","token-exchange-failed":"Dropbox didn’t accept the sign-in. Connect again.","auth-revoked":`${cr} no longer has access to your Dropbox. Connect again.`,"missing-scope":"The Dropbox app is missing a permission. Enable files.metadata.read, files.content.read and files.content.write in the App Console, then connect again.","rate-limited":"Dropbox is busy right now. Try again in a minute.",network:"Couldn’t reach Dropbox. Check your connection and try again.",unexpected:"Something went wrong talking to Dropbox. Try again."};function Np(t){return w4[t]}let rd=class extends z{constructor(){super(...arguments),this._status=new x(this,Bt),this._error=new x(this,eh)}_handleConnect(){w.dispatch(gi())}render(){const t=this._status.value==="error"?this._error.value:void 0;return c`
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
                        ${Np(e)}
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
        `}};rd=v4([T("ms-connect-actions")],rd);function Vp({id:t,connected:e}){return c`
        <section class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m" aria-labelledby="${t}-title">
            <div class="rl-row rl-justify-between rl-gap-m">
                <strong id="${t}-title">Dropbox</strong>
                ${e?c`<span class="rl-row rl-gap-s rl-nowrap"><span class="ms-status-dot" aria-hidden="true"></span>Connected</span>`:k}
            </div>
            <dl class="ms-dropbox-jobs rl-column rl-gap-s">
                <div class="rl-column">
                    <dt class="rl-font-bold">Library</dt>
                    <dd class="rl-text-m ms-text-muted">Plays the MP3s you put in Apps › ${Ae}.</dd>
                </div>
                <div class="rl-column">
                    <dt class="rl-font-bold">Sync</dt>
                    <dd class="rl-text-m ms-text-muted">Keeps your playlists, stations, videos, history and settings the same on your devices.</dd>
                </div>
            </dl>
            <div class="rl-column rl-gap-xs">
                <p class="rl-text-m ms-text-muted">${cr} sees only its own folder, Apps › ${Ae}, and nothing else in your Dropbox.</p>
                <p class="rl-text-m ms-text-muted">No ${cr} account: your data stays on your devices and in your Dropbox. Radio and YouTube work without it.</p>
            </div>
            ${e??c`<ms-connect-actions></ms-connect-actions>`}
        </section>
    `}function y4(t){const e=t.pathname.toLowerCase();return e.endsWith(".pls")||e.endsWith(".m3u")}function b4(t){return t.includes("#EXT-X-")}function _4(t,e){for(const r of t.split(/\r?\n/)){const s=r.trim();if(!s||s.startsWith("#")||s.startsWith("["))continue;const i=/^File\d+\s*=\s*(.+)$/i.exec(s);if(!i&&/^[A-Za-z]+\d*\s*=/.test(s))continue;const n=x4(i?i[1]:s,e);if(n)return n}}function x4(t,e){let r;try{r=new URL(t.trim(),e)}catch(s){if(s instanceof TypeError)return;throw s}return r.protocol==="http:"||r.protocol==="https:"?r:void 0}async function jp(t,e){const r=es(t);if(!r)return{ok:!1,reason:"invalid-url"};let s=r,i=jo(r);if(y4(r)){let n;try{n=await e.fetchText(r.href)}catch{return{ok:!1,reason:"playlist-unreadable"}}if(b4(n))i=!0;else{const o=_4(n,r);if(!o)return{ok:!1,reason:"playlist-empty"};s=o,i=jo(o)}}if(e.secureContext&&s.protocol==="http:"){const n=new URL(s.href);return n.protocol="https:",await e.probe(n.href,i)?{ok:!0,streamUrl:n.href,isHls:i}:{ok:!1,reason:"insecure"}}return await e.probe(s.href,i)?{ok:!0,streamUrl:s.href,isHls:i}:{ok:!1,reason:"unplayable",stream:{streamUrl:s.href,isHls:i}}}const Up=12e3,C4="application/vnd.apple.mpegurl";class $4 extends Error{constructor(e){super(`Fetching the playlist file failed with HTTP ${e}.`),this.status=e,this.name="PlaylistFetchError"}}function Hp(){return{fetchText:k4,probe:S4,secureContext:location.protocol==="https:"}}async function k4(t){const e=await fetch(t);if(!e.ok)throw new $4(e.status);return e.text()}async function S4(t,e){if(e&&new Audio().canPlayType(C4)==="")return L4(t);const r=new Audio;r.muted=!0,r.preload="metadata";try{return await new Promise(s=>{const i=setTimeout(()=>s(!1),Up),n=o=>()=>{clearTimeout(i),s(o)};r.addEventListener("loadedmetadata",n(!0),{once:!0}),r.addEventListener("error",n(!1),{once:!0}),r.src=t})}finally{r.removeAttribute("src"),r.load()}}async function L4(t){try{return(await fetch(t,{signal:AbortSignal.timeout(Up)})).ok}catch{return!1}}const A4={"invalid-url":"That isn’t a web link. Paste the stream’s address, starting with http:// or https://.","playlist-unreadable":"Couldn’t open this playlist file: its server doesn’t let other sites read it. Open the link yourself and paste the stream address from inside it.","playlist-empty":"This playlist file doesn’t name a stream.",insecure:"This stream only works over plain http://, which browsers block on a secure page like this one, so it can’t be added. Look for an https:// address for the station.",unplayable:"Couldn’t play this stream here. It may be offline, in a format this browser can’t play, or not a stream at all."},E4="Couldn’t connect to this station. It may be offline, or its stream may not play in this browser. Press play to try again.";function qp(t){switch(t.status){case"error":return"Couldn’t connect to this station";case"loading":return t.stationReconnects>0?"Reconnecting…":"Connecting…";default:return"Live radio"}}function Yp(t){switch(t){case"checking":return"Checking that it plays here…";case"failed":return"Doesn’t play here";default:return}}var T4=Object.defineProperty,R4=Object.getOwnPropertyDescriptor,xs=(t,e,r,s)=>{for(var i=s>1?void 0:s?R4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&T4(e,r,i),i};let yr=class extends z{constructor(){super(...arguments),this._checking=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._checking=!1,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._checking)return;const r=++this._checkCount;this._checking=!0,this._failure=void 0;const s=await jp(e,Hp());r===this._checkCount&&(this._checking=!1,s.ok?this._add(s):this._failure={reason:s.reason,stream:s.stream})}_handleAddAnyway(){const t=this._failure?.stream;t&&this._add(t)}_handleDismiss(){this._failure=void 0}_add(t){const e=this._nameInput?.value?.trim()??"",r=es(t.streamUrl),s=e||(r?Iv(r):t.streamUrl),i=w.dispatch(Yv({name:s,streamUrl:t.streamUrl,isHls:t.isHls}));this._failure=void 0,this._urlInput&&(this._urlInput.value=""),this._nameInput&&(this._nameInput.value=""),this.isConnected&&b0()&&kr(go(),gs(i.payload.id))}render(){return c`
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
                ${this._failure?this._renderFailure(this._failure):k}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._checking}>Add station</wa-button>
                    ${this._checking?c`<span class="rl-text-m ms-text-muted" role="status">Checking the stream…</span>`:k}
                </div>
            </form>
        `}_renderFailure(t){return c`
            <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m" role="alert">
                <p>${A4[t.reason]}</p>
                <div class="rl-row rl-gap-m">
                    ${t.stream?c`<wa-button size="s" @click=${this._handleAddAnyway}>Add anyway</wa-button>`:k}
                    <wa-button size="s" appearance="plain" @click=${this._handleDismiss}>Dismiss</wa-button>
                </div>
            </div>
        `}};xs([D()],yr.prototype,"_checking",2);xs([D()],yr.prototype,"_failure",2);xs([B(".ms-add-station-url")],yr.prototype,"_urlInput",2);xs([B(".ms-add-station-name")],yr.prototype,"_nameInput",2);yr=xs([T("ms-add-station")],yr);const P4="https://www.youtube.com/oembed",M4=8e3;async function O4(t,e=(r,s)=>fetch(r,s)){const r=`${P4}?format=json&url=${encodeURIComponent(ph(t))}`;let s;try{s=await e(r,{signal:AbortSignal.timeout(M4)})}catch(a){if(a instanceof TypeError||a instanceof DOMException)return{ok:!1,reason:"unreachable"};throw a}if(s.status===401)return{ok:!1,reason:"not-embeddable"};if(s.status===404||s.status===403)return{ok:!1,reason:"not-found"};if(!s.ok)return{ok:!1,reason:"unreachable"};let i;try{i=await s.json()}catch(a){if(a instanceof SyntaxError)return{ok:!1,reason:"unreachable"};throw a}const{title:n,author_name:o}=i??{};return typeof n!="string"||n.trim()===""?{ok:!1,reason:"unreachable"}:{ok:!0,info:{title:n.trim(),channel:typeof o=="string"?o.trim():""}}}const z4=new Set(["official","music","video","videoclip","clip","lyric","lyrics","audio","visualizer","visualiser","hd","hq","uhd","4k","8k","1080p","720p","remaster","remastered","mv","m/v","with","explicit","full","version"]),I4=/\([^()]*\)|\[[^\[\]]*\]|【[^【】]*】/g,Kp=[" - "," – "," — "],Wp=" | ";function sd(t){const e=t.toLowerCase().split(/[\s,/&+]+/).filter(Boolean);return e.length>0&&e.every(r=>z4.has(r)||/^(?:19|20)\d{2}$/.test(r))}function F4(t){let e=t.replace(I4,r=>sd(r.slice(1,-1))?"":r);for(const r of[Wp,...Kp]){const s=e.lastIndexOf(r);s>0&&sd(e.slice(s+r.length))&&(e=e.slice(0,s))}return e.replace(/\s+/g," ").trim()}function id(t){const e=t.replace(/\s+-\s+Topic$/i,"").replace(/(?<=\S)VEVO$/i,"").trim();return e===""?void 0:e}function nd(t,e){for(const r of e){const s=t.indexOf(r);if(s<=0)continue;const i=t.slice(0,s).trim(),n=t.slice(s+r.length).trim();if(i&&n)return{left:i,right:n}}}function D4(t,e){const r=F4(t);if(r==="")return{title:t.trim(),artist:id(e)};const s=nd(r,Kp)??nd(r,[Wp]);return s?{title:s.right,artist:s.left}:{title:r,artist:id(e)}}const B4=/^[A-Za-z0-9_-]{11}$/,N4=new Set(["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"]),V4="youtu.be",j4=new Set(["shorts","embed","live","v"]);function U4(t){const e=H4(t.trim());if(!e)return{kind:"unknown"};const r=e.pathname.split("/").filter(Boolean);if(e.hostname===V4)return so(r[0]);if(!N4.has(e.hostname))return{kind:"unknown"};const[s,i]=r;return s==="watch"?e.searchParams.has("v")?so(e.searchParams.get("v")??void 0):{kind:"unknown"}:s!==void 0&&j4.has(s)?so(i):s==="playlist"||s==="channel"||s==="c"||s==="user"||s?.startsWith("@")?{kind:"collection"}:{kind:"unknown"}}function so(t){return t!==void 0&&B4.test(t)?{kind:"video",id:t}:{kind:"unknown"}}function H4(t){if(t)for(const e of[t,`https://${t}`])try{const r=new URL(e);if(r.protocol==="http:"||r.protocol==="https:")return r}catch(r){if(!(r instanceof TypeError))throw r}}async function q4(t,e,r){const s=U4(t);if(s.kind==="unknown")return{ok:!1,reason:"invalid-link"};if(s.kind==="collection")return{ok:!1,reason:"collection"};if(e.has(s.id))return{ok:!1,reason:"already-added",existingId:s.id};const i=await O4(s.id,r);if(!i.ok)return{ok:!1,reason:i.reason};const{title:n,channel:o}=i.info;return{ok:!0,id:s.id,channel:o,videoTitle:n,guess:D4(n,o)}}const Y4={"invalid-link":"That isn’t a YouTube video link. Paste the address of a video, like youtube.com/watch?v=… or youtu.be/….",collection:"That link is a playlist or a channel. Open one video and paste its link.","already-added":"This video is already in your list.","not-found":"YouTube has no video at that link. It may have been removed or made private.","not-embeddable":"The owner of this video doesn’t allow it to play outside YouTube, so it can’t be added.",unreachable:"Couldn’t reach YouTube to check the link. Check your connection and try again."};var K4=Object.defineProperty,W4=Object.getOwnPropertyDescriptor,Ir=(t,e,r,s)=>{for(var i=s>1?void 0:s?W4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&K4(e,r,i),i};let He=class extends z{constructor(){super(...arguments),this.seed="",this.station=!1,this.video=!1,this._failed=!1}willUpdate(t){t.has("icon")&&(this._failed=!1)}_handleError(){this._failed=!0}render(){const t=this.video&&this.icon&&!this._failed?c`<img class="ms-cover-img" src=${this.icon} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" @error=${this._handleError}>`:void 0;return c`
            <span class="ms-cover-tile rl-frame" style=${rt({"--cover-hue":String(zv(this.seed))})} aria-hidden="true">
                ${t??(this.station?tl:this.video?Ip:os)}
            </span>
        `}};Ir([f()],He.prototype,"seed",2);Ir([f({type:Boolean})],He.prototype,"station",2);Ir([f({type:Boolean})],He.prototype,"video",2);Ir([f()],He.prototype,"icon",2);Ir([D()],He.prototype,"_failed",2);He=Ir([T("ms-cover-tile")],He);var X4=Object.defineProperty,G4=Object.getOwnPropertyDescriptor,We=(t,e,r,s)=>{for(var i=s>1?void 0:s?G4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&X4(e,r,i),i};let ue=class extends z{constructor(){super(...arguments),this._checking=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._checking=!1,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._checking)return;const r=++this._checkCount;this._checking=!0,this._failure=void 0;const s=new Set(w.getState().videos.videos.map(n=>n.id)),i=await q4(e,s);if(r===this._checkCount){if(this._checking=!1,!i.ok){this._failure=i.reason;return}this._found={id:i.id,videoTitle:i.videoTitle,channel:i.channel,title:i.guess.title,artist:i.guess.artist??""}}}_handleSave(t){t.preventDefault();const e=this._found;if(!e)return;const r=(this._titleInput?.value??e.title).trim()||e.videoTitle,s=(this._artistInput?.value??e.artist).trim();w.dispatch(tw({id:e.id,title:r,artist:s||void 0,channel:e.channel})),this._found=void 0,this._urlInput&&(this._urlInput.value=""),kr(vo(),an(e.id))}_handleBack(){this._found=void 0}render(){return this._found?this._renderReview(this._found):this._renderLink()}_renderLink(){return c`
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
                ${this._failure?c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${Y4[this._failure]}</div>`:k}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._checking}>Find video</wa-button>
                    ${this._checking?c`<span class="rl-text-m ms-text-muted" role="status">Checking with YouTube…</span>`:k}
                </div>
                <p class="rl-text-s ms-text-muted">
                    Videos play through YouTube. Adding one means you agree to the
                    <a class="ms-text-link" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>
                    and ${cr}’s <a class="ms-text-link" href="/terms/" target="_blank" rel="noopener">Terms of Use</a>
                    and <a class="ms-text-link" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.
                </p>
            </form>
        `}_renderReview(t){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSave} novalidate>
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${t.videoTitle} .icon=${fh(t.id)}></ms-cover-tile>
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
        `}};We([D()],ue.prototype,"_checking",2);We([D()],ue.prototype,"_failure",2);We([D()],ue.prototype,"_found",2);We([B(".ms-add-video-url")],ue.prototype,"_urlInput",2);We([B(".ms-add-video-title")],ue.prototype,"_titleInput",2);We([B(".ms-add-video-artist")],ue.prototype,"_artistInput",2);ue=We([T("ms-add-video")],ue);var J4=Object.defineProperty,Z4=Object.getOwnPropertyDescriptor,vn=(t,e,r,s)=>{for(var i=s>1?void 0:s?Z4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&J4(e,r,i),i};const Q4="https://www.youtube.com/",od=new WeakSet;let ls=class extends z{constructor(){super(...arguments),this.view={view:"home"},this._playlistName="",this._connection=new x(this,Bt),this._account=new x(this,th)}updated(t){const{view:e}=this;!t.has("view")||e.section===void 0||od.has(e)||(od.add(e),this._scrollTo(e,e.section))}async _scrollTo(t,e){await zp(this);const r=this._body,s=this.querySelector(`#ms-add-${e}`);if(this.view!==t||!r||!s)return;const i=parseFloat(getComputedStyle(r).paddingTop)||0;r.scrollTop+=s.getBoundingClientRect().top-r.getBoundingClientRect().top-i}_handleFindStations(){history.replaceState(history.state,"",Rt(Hi("radio"))),j(Te({view:"find"}),{dive:!0})}_handleSettings(t){t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),j(wo(),{dive:!0}))}_handlePlaylistName(t){this._playlistName=t.target.value??""}_handleCreatePlaylist(t){t.preventDefault();const e=w.dispatch(Jh({name:this._playlistName}));e!==void 0&&(this._playlistName="",kr(Re(),e))}render(){return c`
            <div class="ms-add rl-column">
                ${Ft({title:"Add"})}
                <div class="ms-add-body rl-height-fill rl-scroll rl-padding-x-m rl-padding-y-xl">
                    <div class="rl-column rl-gap-xl rl-width-m rl-center-self">
                        ${this._renderSection("library","Library",this._renderLibrary())}
                        ${this._renderSection("radio","Radio",this._renderRadio())}
                        ${this._renderSection("youtube","YouTube",this._renderYoutube())}
                        ${this._renderSection("playlist","Playlist",this._renderPlaylist())}
                    </div>
                </div>
            </div>
        `}_renderSection(t,e,r){return c`
            <section id="ms-add-${t}" class="rl-column rl-gap-m" aria-labelledby="ms-add-${t}-title">
                <h2 id="ms-add-${t}-title" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e}</h2>
                ${r}
            </section>
        `}_renderLibrary(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return Vp({id:"ms-add-dropbox",connected:e?c`
                    <p class="rl-text-m">
                        Connected as <strong>${t.displayName}</strong> ·
                        <a class="ms-text-link" href=${Rt(wo())} @click=${this._handleSettings}>Manage it in Settings</a>
                    </p>
                `:void 0})}_renderRadio(){return c`
            <div class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m">
                <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" @click=${this._handleFindStations}>
                    <span class="ms-menu-icon">${wr}</span>
                    <span class="rl-width-fill">Find stations online</span>
                    <span class="ms-menu-icon">${de}</span>
                </button>
                <h3 class="rl-text-m rl-font-bold">Or add one by its link</h3>
                <ms-add-station></ms-add-station>
            </div>
        `}_renderYoutube(){return c`
            <div class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m">
                <a class="ms-menu-item rl-row rl-nowrap rl-gap-m" href=${Q4} target="_blank" rel="noopener noreferrer">
                    <span class="ms-menu-icon">${wr}</span>
                    <span class="rl-width-fill">Search on YouTube</span>
                    <span class="ms-menu-icon" role="img" aria-label="Opens in a new tab">${Fp}</span>
                </a>
                <h3 class="rl-text-m rl-font-bold">Add one by its link</h3>
                <ms-add-video></ms-add-video>
            </div>
        `}_renderPlaylist(){const t=this._playlistName.trim();return c`
            <form class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m" @submit=${this._handleCreatePlaylist}>
                <wa-input
                    label="Name"
                    autocomplete="off"
                    maxlength=${pn}
                    .value=${this._playlistName}
                    @input=${this._handlePlaylistName}
                ></wa-input>
                <div>
                    <wa-button type="submit" variant="brand" ?disabled=${!t}>New playlist</wa-button>
                </div>
            </form>
        `}};vn([f({attribute:!1})],ls.prototype,"view",2);vn([D()],ls.prototype,"_playlistName",2);vn([B(".ms-add-body")],ls.prototype,"_body",2);ls=vn([T("ms-add-page")],ls);var tb=Object.getOwnPropertyDescriptor,eb=(t,e,r,s)=>{for(var i=s>1?void 0:s?tb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=o(i)||i);return i};let ad=class extends z{constructor(){super(...arguments),this._started=!1}connectedCallback(){super.connectedCallback(),!this._started&&(this._started=!0,this._complete())}async _complete(){const t=new URL(hu,window.location.origin);t.search=fu().toString(),await w.dispatch(Me(t.href)),j(Be([]),{replace:!0})}render(){return c`
            <div class="rl-column rl-align-center rl-gap-m rl-padding-y-2xl" role="status">
                <wa-spinner class="ms-page-spinner"></wa-spinner>
                <span class="ms-text-muted">Finishing the Dropbox connection…</span>
            </div>
        `}};ad=eb([T("ms-auth-callback")],ad);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ld=(t,e,r)=>{const s=new Map;for(let i=e;i<=r;i++)s.set(t[i],i);return s},Jt=Oi(class extends zi{constructor(t){if(super(t),t.type!==jt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,r){let s;r===void 0?r=e:e!==void 0&&(s=e);const i=[],n=[];let o=0;for(const a of t)i[o]=s?s(a,o):o,n[o]=r(a,o),o++;return{values:n,keys:i}}render(t,e,r){return this.dt(t,e,r).values}update(t,[e,r,s]){const i=Vm(t),{values:n,keys:o}=this.dt(e,r,s);if(!Array.isArray(i))return this.ut=o,n;const a=this.ut??=[],l=[];let d,h,u=0,v=i.length-1,p=0,g=n.length-1;for(;u<=v&&p<=g;)if(i[u]===null)u++;else if(i[v]===null)v--;else if(a[u]===o[p])l[p]=Ce(i[u],n[p]),u++,p++;else if(a[v]===o[g])l[g]=Ce(i[v],n[g]),v--,g--;else if(a[u]===o[g])l[g]=Ce(i[u],n[g]),Vr(t,l[g+1],i[u]),u++,g--;else if(a[v]===o[p])l[p]=Ce(i[v],n[p]),Vr(t,i[u],i[v]),v--,p++;else if(d===void 0&&(d=ld(o,p,g),h=ld(a,u,v)),d.has(a[u]))if(d.has(a[v])){const y=h.get(o[p]),b=y!==void 0?i[y]:null;if(b===null){const _=Vr(t,i[u]);Ce(_,n[p]),l[p]=_}else l[p]=Ce(b,n[p]),Vr(t,i[u],b),i[y]=null;p++}else Ln(i[v]),v--;else Ln(i[u]),u++;for(;p<=g;){const y=Vr(t,l[g+1]);Ce(y,n[p]),l[p++]=y}for(;u<=v;){const y=i[u++];y!==null&&Ln(y)}return this.ut=o,Gd(t,l),ut}}),cd=8,rb=1e3;function sb({count:t,rowHeight:e,scrollTop:r,viewportHeight:s}){const i=s||rb,n=Math.min(r,Math.max(0,t*e-i));return{first:Math.max(0,Math.floor(n/e)-cd),end:Math.min(t,Math.ceil((n+i)/e)+cd)}}class Xp{constructor(e,r){this.scrollTop=0,this.height=0,this._host=e,this._shape=r,e.addController(this)}hostDisconnected(){this._observer?.disconnect(),this._observer=void 0}get range(){return this._rangeAt(this.scrollTop)}attach(e){this._observer&&this._scroller===e||(this._observer?.disconnect(),this._scroller=e,this._observer=new ResizeObserver(()=>this._measure()),this._observer.observe(e),this.height=e.clientHeight)}handleScroll(){const e=this.range;this.scrollTop=this._scroller?.scrollTop??0;const r=this.range;(e.first!==r.first||e.end!==r.end)&&this._host.requestUpdate()}_rangeAt(e){return sb({...this._shape(),scrollTop:e,viewportHeight:this.height})}_measure(){const e=this._scroller?.clientHeight??0;e!==this.height&&(this.height=e,this._host.requestUpdate())}}function Oe(t){if(t===void 0||!Number.isFinite(t)||t<0)return"–";const e=Math.floor(t),r=Math.floor(e/3600),s=Math.floor(e%3600/60),i=String(e%60).padStart(2,"0");return r>0?`${r}:${String(s).padStart(2,"0")}:${i}`:`${s}:${i}`}const dd="ms.library.scroll",ib=200;class nb{constructor(e){this._storage=e}get(e){return this._load().get(e)}set(e,r){const s=this._load();for(s.delete(e),r>0&&s.set(e,Math.round(r));s.size>ib;)s.delete(s.keys().next().value);this._save(s)}_load(){if(this._positions)return this._positions;this._positions=new Map;try{const e=JSON.parse(this._storage.getItem(dd)??"{}");if(e&&typeof e=="object")for(const[r,s]of Object.entries(e))typeof s=="number"&&Number.isFinite(s)&&s>0&&this._positions.set(r,s)}catch(e){if(!(e instanceof SyntaxError)&&!(e instanceof DOMException))throw e;X.warn("Couldn’t read the remembered scroll positions",{error:e})}return this._positions}_save(e){try{this._storage.setItem(dd,JSON.stringify(Object.fromEntries(e)))}catch(r){if(!(r instanceof DOMException))throw r;X.warn("Couldn’t save the remembered scroll positions",{error:r})}}}function rl(t,e={}){const{currentTrackId:r,status:s}=w.getState().player;t===r&&s!=="error"||w.dispatch(zt({trackId:t,context:e.context??null})),e.stay||j("/player")}const io=new Map,Gp=U("radio/keepStation",async(t,{getState:e,dispatch:r})=>{const s=G(t);if(s?.kind!=="station")return!1;const{id:i}=s;if(ln(e(),i))return!0;const n=e().radio.found[i];if(!n)return!1;if(e().radio.played.includes(i))return r(Lc({...n,addedAt:Date.now()})),!0;const o=io.get(i);if(o)return o;const a=(async()=>{r(Xv(i));try{const l=await jp(n.streams[0],Hp());return l.ok?(r(Lc({...n,streams:[l.streamUrl,...n.streams.slice(1)],isHls:l.isHls,addedAt:Date.now()})),!0):(r(_h(i)),!1)}finally{r(Gv(i)),io.delete(i)}})();return io.set(i,a),a}),Jp=U("favorites/toggle",async(t,{getState:e,dispatch:r})=>{const s=G(t);if(s?.kind!=="station"){r(Gh({playlistId:Wt,ref:t}));return}const i=ln(e(),s.id)?.favorite!==!0;i&&!await r(Gp(t)).unwrap()||r(Kv({id:s.id,favorite:i}))}),Zp=H([Zh,mh],(t,e)=>new Set([...t.entries.map(r=>r.ref),...e]));var ob=Object.defineProperty,ab=Object.getOwnPropertyDescriptor,Cs=(t,e,r,s)=>{for(var i=s>1?void 0:s?ab(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&ob(e,r,i),i};let br=class extends z{constructor(){super(...arguments),this.ref="",this.label="",this.show="both",this._favorites=new x(this,Zp)}_handleHeart(){w.dispatch(Jp(this.ref))}_handleMenu(){w.dispatch(Tt({kind:"item-menu",ref:this.ref,playlistId:this.playlistId}))}render(){const t=this._favorites.value.has(this.ref);return c`
            <span class="ms-item-actions rl-row rl-nowrap rl-gap-xs">
                ${E(this.show!=="more",()=>c`
                    <button
                        class=${P({"ms-icon-btn":!0,"ms-row-heart":!0,"ms-row-heart--on":t})}
                        aria-pressed=${t?"true":"false"}
                        aria-label=${t?`Remove ${this.label} from favorites`:`Add ${this.label} to favorites`}
                        @click=${this._handleHeart}
                    >${t?_s:Bp}</button>
                `)}
                ${E(this.show!=="heart",()=>c`
                    <button class="ms-icon-btn ms-row-more" aria-label="More actions for ${this.label}" @click=${this._handleMenu}>${Dp}</button>
                `)}
            </span>
        `}};Cs([f()],br.prototype,"ref",2);Cs([f({attribute:"playlist-id"})],br.prototype,"playlistId",2);Cs([f()],br.prototype,"label",2);Cs([f()],br.prototype,"show",2);br=Cs([T("ms-item-actions")],br);var lb=Object.defineProperty,cb=Object.getOwnPropertyDescriptor,ye=(t,e,r,s)=>{for(var i=s>1?void 0:s?cb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&lb(e,r,i),i};const no={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},ud=new nb(sessionStorage),hd={regular:44,compact:56};function db(t){switch(t.kind){case"folder":return`folder:${t.folder.key}`;case"track":return`track:${t.track.id}`;case"heading":return`heading:${t.key}`}}function ub(t){return t.trackNo===void 0?"":String(t.trackNo).padStart(2,"0")}function hb(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"track":"tracks"}`}let Xt=class extends z{constructor(){super(...arguments),this.rows=[],this.compact=!1,this.viewKey="",this.remember=!1,this.stay=!1,this._currentId=new x(this,Ua),this._status=new x(this,Rr),this._viewport=new Xp(this,()=>({count:this.rows.length,rowHeight:this._rowHeight}))}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){!t.has("viewKey")&&!t.has("remember")||(this._saveScroll(),this._shown={key:this.viewKey,remember:this.remember},this._viewport.scrollTop=this.remember?ud.get(this.viewKey)??0:0)}updated(t){const e=this._scroller;e&&(this._viewport.attach(e),(t.has("viewKey")||t.has("remember"))&&(e.scrollTop=this._viewport.scrollTop),this.reveal!==void 0&&(t.has("reveal")||t.has("viewKey"))&&this._revealCurrent(e))}_revealCurrent(t){const e=this.rows.findIndex(n=>n.kind==="track"&&n.track.id===this.reveal);if(e===-1)return;const r=this._rowHeight,s=e*r,i=t.clientHeight;s>=t.scrollTop&&s+r<=t.scrollTop+i||(t.scrollTop=Math.max(0,s-(i-r)/2),this._viewport.handleScroll())}_saveScroll(){this._shown?.remember&&this._scroller&&ud.set(this._shown.key,this._scroller.scrollTop)}get _rowHeight(){return this.compact?hd.compact:hd.regular}_handleScroll(){this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const r=e.closest(".ms-row");if(r)if(r.dataset.href){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;t.preventDefault(),j(r.dataset.href,{dive:!0})}else r.dataset.track&&rl(r.dataset.track,{stay:this.stay})}_renderRow(t,e,r,s){switch(t.kind){case"folder":return this._renderFolder(t.folder,e);case"track":return this._renderTrack(t.track,e,t.track.id===r,s);case"heading":return this._renderHeading(t,e)}}_renderHeading(t,e){return c`
            <div class=${P({...no,"ms-row--heading":!0})} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length}>
                <span class="ms-row-heading rl-text-truncate">${t.title}</span>
                ${t.detail?c`<span class="rl-text-m ms-text-muted">${t.detail}</span>`:k}
            </div>
        `}_renderFolder(t,e){const r=Be(t.path);return c`
            <div class=${P(no)} data-href=${r} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon">${Qa}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Rt(r)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${hb(t.trackCount,this.compact)}
                    <span class="ms-row-icon">${de}</span>
                </span>
            </div>
        `}_renderTrack(t,e,r,s){const i=r?c`<span class=${P({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":s})}>${os}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${vr}</span>`,n=c`<ms-item-actions show="more" .ref=${Lt(t.id)} label=${t.title}></ms-item-actions>`,o=P({...no,"ms-row--current":r}),a={posinset:e,setsize:this.rows.length};return this.compact?c`
                <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${r?"true":k}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead">${i}</span>
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${t.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[t.artist,Oe(t.durationSec)].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${n}
                </div>
            `:c`
            <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${r?"true":k}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead rl-row rl-nowrap rl-gap-s">
                        ${i}
                        <span class="ms-row-number rl-text-m ms-text-muted">${ub(t)}</span>
                    </span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${t.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${t.artist??"–"}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-time rl-text-m ms-text-muted">${Oe(t.durationSec)}</span>
                    ${n}
                </div>
            </div>
        `}render(){const t=this._currentId.value,e=this._status.value==="playing",r=this._rowHeight,{first:s,end:i}=this._viewport.range,n=this.rows.slice(s,i);return c`
            <div
                class=${P({"ms-folder-view":!0,"ms-rows--compact":this.compact,"rl-column":!0})}
                style=${rt({"--ms-row-h":`${r}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${rt({height:`${this.rows.length*r}px`})}>
                        <div class="ms-row-window" role="list" style=${rt({transform:`translateY(${s*r}px)`})}>
                            ${Jt(n,db,(o,a)=>this._renderRow(o,s+a+1,t,e))}
                        </div>
                    </div>
                </div>
            </div>
        `}};ye([f({attribute:!1})],Xt.prototype,"rows",2);ye([f({type:Boolean})],Xt.prototype,"compact",2);ye([f({attribute:"view-key"})],Xt.prototype,"viewKey",2);ye([f({type:Boolean})],Xt.prototype,"remember",2);ye([f({type:Boolean})],Xt.prototype,"stay",2);ye([f()],Xt.prototype,"reveal",2);ye([B(".ms-row-scroller")],Xt.prototype,"_scroller",2);Xt=ye([T("ms-folder-view")],Xt);var pb=Object.getOwnPropertyDescriptor,fb=(t,e,r,s)=>{for(var i=s>1?void 0:s?pb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=o(i)||i);return i};const mb={network:"Couldn’t reach Dropbox to list your music. Check your connection.","rate-limited":"Dropbox is busy right now. Try again in a minute."},gb={"missing-scope":"Reading tags needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again."};let pd=class extends z{constructor(){super(...arguments),this._scan=new x(this,un),this._tags=new x(this,Vh),this._tagError=new x(this,hw)}_handleRefresh(){w.dispatch(Kt())}_handleRetryTags(){w.dispatch(Yo())}render(){return c`${this._renderScan()}${this._renderTags(this._tags.value)}`}_renderScan(){const t=this._scan.value;return t.status==="scanning"?c`
                <div class="rl-row rl-gap-s rl-padding-x-m rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Listing your ${Ae} folder… ${t.listed.toLocaleString()} MP3s so far
                </div>
            `:t.status==="error"?c`
                <div class="ms-notice ms-notice--danger rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="alert">
                    <span>${(t.error&&mb[t.error])??"Something went wrong listing your music."}</span>
                    <wa-button size="s" @click=${this._handleRefresh}>Try again</wa-button>
                </div>
            `:k}_renderTags(t){if(t.pending>0)return c`
                <div class="rl-row rl-gap-s rl-padding-x-m rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Reading tags ${(t.total-t.pending).toLocaleString()} / ${t.total.toLocaleString()}
                </div>
            `;if(t.failed>0){const e=this._tagError.value,r=e&&gb[e],s=`${t.failed.toLocaleString()} ${t.failed===1?"file":"files"}`;return c`
                <div class="ms-notice rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="status">
                    <span>${r??`Couldn’t read the tags of ${s}. Their names come from the file names.`}</span>
                    ${r?k:c`<wa-button size="s" @click=${this._handleRetryTags}>Try again</wa-button>`}
                </div>
            `}return k}};pd=fb([T("ms-scan-status")],pd);var vb=Object.defineProperty,wb=Object.getOwnPropertyDescriptor,sl=(t,e,r,s)=>{for(var i=s>1?void 0:s?wb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&vb(e,r,i),i};let xi=class extends z{constructor(){super(...arguments),this.folder=[],this.embedded=!1,this._index=new x(this,Ha),this._total=new x(this,uw),this._scan=new x(this,un),this._connection=new x(this,Bt),this._compact=new gr(this,bs)}connectedCallback(){super.connectedCallback(),this._connection.value==="connected"&&w.dispatch(ss())}updated(){this._connection.value==="connected"&&w.dispatch(ss());const t=_c(this.folder),e=this._index.value;this._scan.value.status!=="done"||!t||e.nodes.has(t)||j(Be(W1(e,t).path),{replace:!0,dive:gu()})}_handleRefresh(){w.dispatch(Kt())}render(){if(this._scan.value.status==="done"&&this._total.value===0)return this._renderEmpty();const t=_c(this.folder),e=this._index.value.nodes.get(t),r=this._compact.matches;return c`
            <div class="ms-library rl-column">
                ${E(!this.embedded,()=>this._renderHeader(e,r))}
                <ms-scan-status></ms-scan-status>
                <ms-folder-view class="rl-height-fill" .rows=${this._rows(e)} ?compact=${r} view-key=${t} remember></ms-folder-view>
            </div>
        `}_rows(t){return t?[...t.folders.map(e=>({kind:"folder",folder:e})),...t.tracks.map(e=>({kind:"track",track:e}))]:[]}_renderHeader(t,e){const r=this.folder.length===0,s=t?.path??this.folder,i=s.at(-1)??"Dropbox",n=s.at(-2)??"Dropbox";return Ft({back:r?void 0:{label:n,path:Be(this.folder.slice(0,-1))},title:i,below:E(!e&&s.length>1,()=>c`<p class="rl-text-m rl-text-truncate ms-text-muted">${s.join(" › ")}</p>`)})}_renderEmpty(){return c`
            <section class="rl-column rl-gap-l rl-width-m rl-center-self rl-padding-x-l rl-padding-y-2xl">
                <h1 class="rl-text-xl rl-font-bold">Your ${Ae} folder is ready</h1>
                <p class="ms-text-muted">
                    Put MP3s in <strong>Dropbox › Apps › ${Ae}</strong> (the folder Dropbox created for ${cr}),
                    in whatever folders you like, then refresh.
                </p>
                <ul class="rl-column rl-gap-xs ms-text-muted ms-empty-list">
                    <li>On the Dropbox website: open the folder and drag files in, or use Upload.</li>
                    <li>Already in your Dropbox: select the files, then ⋯ › Copy or Move to Apps › ${Ae}.</li>
                    <li>With the Dropbox app on this Mac: drag them into the folder in Finder.</li>
                </ul>
                <div>
                    <wa-button variant="brand" @click=${this._handleRefresh}>Refresh</wa-button>
                </div>
            </section>
        `}};sl([f({attribute:!1})],xi.prototype,"folder",2);sl([f({type:Boolean})],xi.prototype,"embedded",2);xi=sl([T("ms-dropbox-source")],xi);var yb=Object.defineProperty,bb=Object.getOwnPropertyDescriptor,Qp=(t,e,r,s)=>{for(var i=s>1?void 0:s?bb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&yb(e,r,i),i};let Go=class extends z{constructor(){super(...arguments),this.route={page:"library"},this._connection=new x(this,Bt),this._error=new x(this,eh),this._justConnected=new x(this,D1)}updated(){this.route.source===void 0&&this._connection.value==="connected"&&j(Be([]),{replace:!0})}_handleDismissNote(){w.dispatch(I1())}render(){const{route:t}=this,r=!(this._connection.value==="connected")||t.source===void 0||t.folder.length===0;return c`
            <div class="ms-library rl-column">
                ${E(r,()=>Ft({title:"Library"}))}
                ${E(this._justConnected.value,()=>this._renderConnectedNote())}
                ${this._renderBody(t,r)}
            </div>
        `}_renderConnectedNote(){return c`
            <div class="ms-notice ms-connected-note rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m" role="status">
                <span class="rl-text-m rl-width-fill">Dropbox connected. Your MP3s are in Library, and your playlists and stations now sync.</span>
                <button class="ms-icon-btn" aria-label="Dismiss" @click=${this._handleDismissNote}>${oe}</button>
            </div>
        `}_renderBody(t,e){const r=this._connection.value;return r==="connected"&&t.source==="dropbox"?c`<ms-dropbox-source class="rl-height-fill" .folder=${t.folder} ?embedded=${e}></ms-dropbox-source>`:r==="restoring"||r==="connected"?c`
                <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
                    <wa-spinner class="ms-page-spinner"></wa-spinner>
                </div>
            `:this._renderNotConnected()}_renderNotConnected(){const t=this._connection.value==="error"?this._error.value:void 0;return c`
            <div class="rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                ${E(t,e=>c`
                    <div class="ms-notice ms-notice--danger ms-radio-notice rl-padding-m rl-radius-m" role="alert">${Np(e)}</div>
                `)}
                ${Ue("No music in your library",{label:"+ Add music",section:"library"})}
            </div>
        `}};Qp([f({attribute:!1})],Go.prototype,"route",2);Go=Qp([T("ms-library-page")],Go);var _b=Object.defineProperty,xb=Object.getOwnPropertyDescriptor,tf=(t,e,r,s)=>{for(var i=s>1?void 0:s?xb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&_b(e,r,i),i};let Jo=class extends z{constructor(){super(...arguments),this.large=!1,this._status=new x(this,Rr)}_handleClick(){w.dispatch(dn())}render(){const t=this._status.value,e=t==="playing";return c`
            <button class="ms-play-btn" @click=${this._handleClick} aria-label=${e?"Pause":"Play"}>
                ${t==="loading"?c`<wa-spinner></wa-spinner>`:e?n4:vr}
            </button>
        `}};tf([f({type:Boolean,reflect:!0})],Jo.prototype,"large",2);Jo=tf([T("ms-play-button")],Jo);var Cb=Object.defineProperty,$b=Object.getOwnPropertyDescriptor,il=(t,e,r,s)=>{for(var i=s>1?void 0:s?$b(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&Cb(e,r,i),i};let Ci=class extends z{constructor(){super(...arguments),this._player=new x(this,Tr)}_handleInput(t){this._dragPosition=t.target.value}_handleCommit(t){const e=t.target.value;this._dragPosition=void 0,w.dispatch(Uo(e))}render(){const t=this._player.value,e=t.duration??this.fallbackDuration,r=this._dragPosition??t.position;return c`
            <div class="rl-row rl-nowrap rl-gap-m">
                <span class="ms-player-time rl-text-s ms-text-muted">${Oe(r)}</span>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <wa-slider
                        class="ms-progress rl-width-fill"
                        label="Seek"
                        min="0"
                        max=${e??0}
                        step="0.1"
                        .value=${r}
                        .valueFormatter=${Oe}
                        ?disabled=${!e}
                        @input=${this._handleInput}
                        @change=${this._handleCommit}
                    ></wa-slider>
                    <span class="ms-player-time rl-text-s ms-text-muted">${Oe(e)}</span>
                </div>
            </div>
        `}};il([f({type:Number})],Ci.prototype,"fallbackDuration",2);il([D()],Ci.prototype,"_dragPosition",2);Ci=il([T("ms-seek-bar")],Ci);var kb=Object.defineProperty,Sb=Object.getOwnPropertyDescriptor,ef=(t,e,r,s)=>{for(var i=s>1?void 0:s?Sb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&kb(e,r,i),i};const Lb=4,Ab=200;function Eb(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}let Zo=class extends z{constructor(){super(...arguments),this._now=new x(this,we),this._player=new x(this,Tr),this._order=new x(this,Or)}updated(){if(!this.isConnected)return;const t=this._videoFrame??void 0;t!==this._docked&&(this._docked&&ar().undock(this._docked),this._docked=t,t&&ar().dock(t))}disconnectedCallback(){super.disconnectedCallback(),this._docked&&ar().undock(this._docked),this._docked=void 0}_handleOpen(){j(Yr("player"))}_handleClose(){w.dispatch(up())}_handlePrevious(){w.dispatch(fn())}_handleNext(){w.dispatch(ns())}_handlePointerDown(t){!t.isPrimary||t.button!==0||t.target.closest("button")||(t.currentTarget.setPointerCapture(t.pointerId),this._drag={pointerId:t.pointerId,x:t.clientX,y:t.clientY,from:this.getBoundingClientRect(),moved:!1})}_handlePointerMove(t){const e=this._drag;if(e?.pointerId!==t.pointerId)return;const r=t.clientX-e.x,s=t.clientY-e.y;if(!e.moved&&Math.hypot(r,s)<Lb)return;e.moved=!0;const{from:i}=e,n=Math.min(Math.max(r,-i.left),window.innerWidth-i.right),o=Math.min(Math.max(s,-i.top),window.innerHeight-i.bottom);this.style.transform=`translate(${n}px, ${o}px)`}_handlePointerUp(t){const e=this._drag;if(e?.pointerId!==t.pointerId||(this._drag=void 0,!e.moved))return;const r=this.getBoundingClientRect();this.style.removeProperty("transform");const s=(this.parentElement??document.documentElement).getBoundingClientRect(),i=r.top+r.height/2<s.top+s.height/2?"top":"bottom";w.dispatch(Ka(i)),this._settle(r)}_settle(t){window.matchMedia("(prefers-reduced-motion: reduce)").matches||requestAnimationFrame(()=>{const e=this.getBoundingClientRect(),r=`translate(${t.left-e.left}px, ${t.top-e.top}px)`;this.animate([{transform:r},{transform:"none"}],{duration:Ab,easing:"cubic-bezier(0.2, 0, 0, 1)"})})}render(){const t=this._now.value;if(!t)return k;const e=Eb(t),r=t.kind==="video"&&this._player.value.status==="error";return c`
            <section class="ms-box rl-column" aria-label="Now playing">
                <div
                    class="ms-box-strip rl-row rl-nowrap rl-gap-xs"
                    @pointerdown=${this._handlePointerDown}
                    @pointermove=${this._handlePointerMove}
                    @pointerup=${this._handlePointerUp}
                    @pointercancel=${this._handlePointerUp}
                >
                    ${r?c`<span class="ms-box-title ms-box-error rl-text-s rl-font-bold rl-text-truncate rl-width-fill" role="alert" title=${e}>Couldn’t play this video</span>`:c`<span class="ms-box-title rl-text-s rl-font-bold rl-text-truncate rl-width-fill" title=${e}>${e}</span>`}
                    <button class="ms-icon-btn ms-box-btn" aria-label="Open the Player" title="Open the Player" @click=${this._handleOpen}>${h4}</button>
                    <button class="ms-icon-btn ms-box-btn" aria-label="Pause and close" title="Pause and close" @click=${this._handleClose}>${oe}</button>
                </div>
                <div class="ms-box-frame">${this._renderFrame(t)}</div>
            </section>
        `}_renderFrame(t){switch(t.kind){case"track":{const{track:e}=t,r=this._player.value.status==="error";return this._renderFile(Lt(e.id),e.title,e.album??e.folder,[uh(e),r?void 0:dh(e)],r?"Couldn’t play this track":void 0,e.durationSec)}case"station":return this._renderStation(t.station.ref,t.station.name,t.station.subtitle);case"video":return this._renderVideo(t.video.thumbnail)}}_renderFile(t,e,r,s,i,n){const{next:o}=this._order.value;return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" .seed=${r}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        ${s.filter(Boolean).map(a=>c`<span class="rl-text-s rl-text-truncate ms-text-muted">${a}</span>`)}
                        ${E(i,()=>c`<span class="rl-text-s rl-text-truncate ms-box-error" role="alert">${i}</span>`)}
                    </div>
                </div>
                <ms-seek-bar class="ms-box-seek" .fallbackDuration=${n}></ms-seek-bar>
                <div class="rl-row rl-nowrap rl-justify-center rl-gap-s">
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handlePrevious} aria-label="Previous track">${Ja}</button>
                    <ms-play-button></ms-play-button>
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handleNext} ?disabled=${!o} aria-label="Next track">${Za}</button>
                </div>
                ${this._renderActions(t,e)}
            </div>
        `}_renderStation(t,e,r){const s=this._player.value,i=s.status==="error";return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" station .seed=${e}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        <span class="rl-row rl-nowrap rl-gap-xs">
                            ${E(s.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class=${i?"rl-text-s rl-text-truncate ms-box-error":"rl-text-s rl-text-truncate ms-text-muted"} role=${i?"alert":"status"}>${qp(s)}</span>
                        </span>
                        <span class="rl-text-s rl-text-truncate ms-text-muted">${r}</span>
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
        `}};ef([B(".ms-box-video")],Zo.prototype,"_videoFrame",2);Zo=ef([T("ms-player-box")],Zo);function rf(t,e,r){return c`
        <p role="alert">Clear all your recent plays? This can’t be undone.</p>
        <div class="rl-row rl-gap-m">
            <wa-button size=${r} @click=${t}>Cancel</wa-button>
            <wa-button size=${r} variant="danger" @click=${e}>Clear recent plays</wa-button>
        </div>
    `}const Tb={"playback-failed":"Couldn’t play this file. It may be damaged or not really an MP3.","missing-scope":"Playing needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again.",network:"Couldn’t reach Dropbox. Check your connection, then press play.","rate-limited":"Dropbox is busy right now. Press play again in a minute."},Rb={"video-unavailable":"This video isn’t available any more. It may have been removed or made private.","video-embedding-blocked":"This video’s owner doesn’t allow it to play outside YouTube. You can still open it there.","playback-failed":"Couldn’t play this video. YouTube’s player may be blocked or offline. Press play to try again."},sf="Something went wrong. Press play to try again.";function nl(t,e,r){return c`
        <div class="rl-row rl-nowrap rl-gap-s">
            <h2 class="ms-now-title rl-text-m rl-text-truncate rl-width-fill">
                <span class="rl-font-bold">${t}</span>${e?c`<span class="ms-text-muted"> · ${e}</span>`:k}
            </h2>
            <ms-item-actions class="ms-now-actions" .ref=${r} label=${t}></ms-item-actions>
        </div>
    `}var Pb=Object.defineProperty,Mb=Object.getOwnPropertyDescriptor,ol=(t,e,r,s)=>{for(var i=s>1?void 0:s?Mb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&Pb(e,r,i),i};const fd="ms-volume-popup";let $i=class extends z{constructor(){super(...arguments),this._player=new x(this,Tr),this._open=!1,this._handleOutsidePointer=t=>{t.composedPath().includes(this)||this._setOpen(!1)},this._handleKeydown=t=>{if(t.key!=="Escape")return;const e=this.contains(document.activeElement);this._setOpen(!1),e&&this._speaker?.focus()}}disconnectedCallback(){super.disconnectedCallback(),this._setOpen(!1)}_setOpen(t){this._open=t,t?(document.addEventListener("pointerdown",this._handleOutsidePointer,!0),document.addEventListener("keydown",this._handleKeydown)):(document.removeEventListener("pointerdown",this._handleOutsidePointer,!0),document.removeEventListener("keydown",this._handleKeydown))}_handleToggle(){this._setOpen(!this._open)}_handleVolumeInput(t){w.dispatch(Eh(t.target.value))}_handleMute(){w.dispatch(Th())}render(){const t=this._player.value,e=t.muted||t.volume===0,r=e?a4:o4;return c`
            <div class="ms-volume-anchor">
                <button
                    class="ms-icon-btn ms-volume-btn"
                    aria-label="Volume"
                    aria-expanded=${this._open?"true":"false"}
                    aria-controls=${fd}
                    @click=${this._handleToggle}
                >${r}</button>
                ${E(this._open,()=>c`
                    <div id=${fd} class="ms-volume-popup rl-row rl-nowrap rl-gap-s rl-padding-x-s rl-padding-y-xs">
                        <button class="ms-icon-btn" @click=${this._handleMute} aria-label=${e?"Unmute":"Mute"}>${r}</button>
                        <wa-slider
                            class="ms-volume"
                            label="Volume"
                            min="0"
                            max="1"
                            step="0.01"
                            .value=${t.muted?0:t.volume}
                            .valueFormatter=${Ob}
                            @input=${this._handleVolumeInput}
                        ></wa-slider>
                    </div>
                `)}
            </div>
        `}};ol([D()],$i.prototype,"_open",2);ol([B(".ms-volume-btn")],$i.prototype,"_speaker",2);$i=ol([T("ms-volume-control")],$i);function Ob(t){return`${Math.round(t*100)}%`}var zb=Object.defineProperty,Ib=Object.getOwnPropertyDescriptor,nf=(t,e,r,s)=>{for(var i=s>1?void 0:s?Ib(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&zb(e,r,i),i};const Fb={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let Qo=class extends z{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Tr),this._track=new x(this,Pr),this._order=new x(this,Or)}_handlePrevious(){w.dispatch(fn())}_handleNext(){w.dispatch(ns())}render(){const t=this._track.value;if(!t)return k;const e=this._player.value,r=e.status==="error"?Tb[e.error??"playback-failed"]??sf:void 0,{next:s}=this._order.value;return c`
            <section class=${P({...Fb,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-cover ms-cover rl-column">
                    <ms-cover-tile class="rl-height-fill" .seed=${t.album??t.folder}></ms-cover-tile>
                    <div class="ms-now-controls rl-column rl-gap-xs rl-padding-x-m rl-padding-y-s">
                        <ms-seek-bar class="ms-now-meter" .fallbackDuration=${t.durationSec}></ms-seek-bar>
                        <div class="ms-now-transport rl-grid rl-gap-s">
                            <span></span>
                            <div class="rl-row rl-nowrap rl-gap-l">
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} aria-label="Previous track">${Ja}</button>
                                <ms-play-button large></ms-play-button>
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!s} aria-label="Next track">${Za}</button>
                            </div>
                            ${E(!this.compact,()=>c`<ms-volume-control></ms-volume-control>`)}
                        </div>
                    </div>
                </div>
                ${nl(t.title,uh(t),Lt(t.id))}
                ${E(r,()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${r}</div>`)}
            </section>
        `}};nf([f({type:Boolean})],Qo.prototype,"compact",2);Qo=nf([T("ms-now-playing")],Qo);const Db=["folder","artist","channel","similar","playlists","favorites","recent"],of={track:["folder","artist","playlists","favorites","recent"],video:["channel","playlists","favorites","recent"],station:["similar","favorites","recent"]};function md(t){return of[t]}function gd(t,e){const r=of[e];return r.includes(t)?t:r[0]}const af="ms.sense.tab",vd="folder";function Bb(t){return Db.some(e=>e===t)}function Nb(t){try{const e=t.getItem(af);return Bb(e)?e:vd}catch{return vd}}function Vb(t,e){try{t.setItem(af,e)}catch{}}function ta(t){return{kind:"playlist",playlistId:t.id}}function jb(t,e){return t.find(e)}function wd(t){if(t.available)switch(t.kind){case"track":return Be(t.track.folder?t.track.folder.split("/"):[]);case"video":return vo();case"station":return go()}switch(G(t.ref)?.kind){case"video":return vo();case"station":return go();default:return}}function lf(t){switch(t){case"not-connected":return"Dropbox is not connected";case"loading":return"Loading your library…";case"load-failed":return"Couldn’t load your library";case"not-in-library":return"No longer in your library";case"station-removed":return"Station removed";case"video-removed":return"Video removed"}}function al(t,e={}){const{currentStationRef:r,status:s}=w.getState().player;t===r&&(s==="playing"||s==="loading")?e.stay||j("/player"):w.dispatch(At({ref:t,context:e.context??null}))}function cf(t,e={}){const{currentVideoRef:r,status:s}=w.getState().player;t===r&&s!=="error"||w.dispatch(Ve({ref:t,context:e.context??null})),e.stay||j("/player")}var Ub=Object.defineProperty,Hb=Object.getOwnPropertyDescriptor,Xe=(t,e,r,s)=>{for(var i=s>1?void 0:s?Hb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&Ub(e,r,i),i};function qb(t){const e=G(t)?.kind;return e==="station"||e==="video"?e:"track"}const Yb={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},yd={regular:52,compact:60},wn=H([t=>t.library.tracks.entities,t=>t.library.scan.status,t=>t.connection.status,t=>t.radio.stations,t=>t.radio.found,t=>t.radio.failed,t=>t.radio.checking,Er],(...t)=>t);let he=class extends z{constructor(){super(...arguments),this.items=[],this.compact=!1,this.stay=!1,this.search=!1,this._inputs=new x(this,wn),this._currentTrackId=new x(this,Ua),this._currentStationRef=new x(this,Mh),this._currentVideoRef=new x(this,lw),this._status=new x(this,Rr)}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const r=e.closest(".ms-row")?.dataset.ref;if(!r)return;const s=w.getState(),i=ft(s,r);if(e.closest(".ms-row-go")){const a=wd(i);a&&j(a,{reveal:r});return}if(!i.available)return;const n=this.context===void 0?{kind:"list",refs:this.items.map(a=>a.ref)}:this.context??void 0,o=this.stay||this.search;i.kind==="track"?rl(i.track.id,{stay:o,context:n}):i.kind==="video"?cf(r,{stay:o,context:n}):al(r,{stay:o,context:n})}render(){this._inputs.value;const t=w.getState(),e=this.compact?yd.compact:yd.regular;return c`
            <div
                class=${P({"ms-item-list":!0,"ms-rows--compact":this.compact})}
                style=${rt({"--ms-row-h":`${e}px`})}
                role="list"
                @click=${this._handleClick}
            >
                ${Jt(this.items,r=>r.ref,r=>this._renderRow(r,ft(t,r.ref)))}
            </div>
        `}_renderRow(t,e){const r=e.available?e.kind:t.snapshot?.kind??qb(t.ref),s=e.available&&this._isCurrent(e),i=s&&this._status.value==="playing";let n,o,a;return e.available?e.kind==="track"?(n=e.track.title,o=this.compact?[e.track.artist,Oe(e.track.durationSec)].filter(Boolean).join(" · "):e.track.artist??"–",a=this.compact?void 0:Oe(e.track.durationSec)):e.kind==="video"?(n=e.video.title,o=e.video.subtitle):(n=e.station.name,o=Yp(xh(w.getState(),e.station.id))??e.station.subtitle):(n=t.snapshot?.title||(r==="station"?"A station":"A track"),o=lf(e.reason)),c`
            <div
                class=${P({...Yb,"ms-row--current":s,"ms-row--unavailable":!e.available})}
                data-ref=${t.ref}
                role="listitem"
                aria-current=${s?"true":k}
                aria-disabled=${e.available?k:"true"}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    ${this._renderLead(e,r,s,i,n)}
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
                            <ms-item-actions show="more" .ref=${t.ref} label=${n} playlist-id=${this.playlistId??k}></ms-item-actions>
                        </div>
                    `}
            </div>
        `}_renderSearchActions(t,e){return c`
            <div class="ms-row-actions rl-row rl-nowrap rl-gap-xs">
                <button class="ms-icon-btn ms-row-play" aria-label="Play ${e}" ?disabled=${!t.available}>${vr}</button>
                <button class="ms-icon-btn ms-row-go" aria-label="Show where ${e} is" ?disabled=${wd(t)===void 0}>${de}</button>
            </div>
        `}_isCurrent(t){switch(t.kind){case"track":return t.track.id===this._currentTrackId.value;case"station":return t.ref===this._currentStationRef.value;case"video":return t.ref===this._currentVideoRef.value}}_renderLead(t,e,r,s,i){if(e==="video"){const o=t.available&&t.kind==="video"?t.video:void 0;return c`
                <span class="ms-row-lead">
                    <ms-cover-tile
                        class=${P({"ms-row-cover":!0,"ms-now-icon--playing":s})}
                        video
                        .seed=${i}
                        .icon=${o?.thumbnail}
                    ></ms-cover-tile>
                </span>
            `}if(e==="station")return c`
                <span class="ms-row-lead">
                    <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":s})} station .seed=${i}></ms-cover-tile>
                </span>
            `;const n=r?c`<span class=${P({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":s})}>${os}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${t.available&&!this.search?vr:os}</span>`;return c`<span class="ms-row-lead">${n}</span>`}};Xe([f({attribute:!1})],he.prototype,"items",2);Xe([f({type:Boolean})],he.prototype,"compact",2);Xe([f({type:Boolean})],he.prototype,"stay",2);Xe([f({type:Boolean})],he.prototype,"search",2);Xe([f({attribute:!1})],he.prototype,"context",2);Xe([f({attribute:"playlist-id"})],he.prototype,"playlistId",2);he=Xe([T("ms-item-list")],he);const Kb=new Intl.Collator(void 0,{sensitivity:"base"});function Wb(t,e){const r=new Set(t.tags);return e.filter(s=>s.ref!==t.ref).map(s=>({other:s,shared:s.tags.filter(i=>r.has(i)).length,sameCountry:t.country!==void 0&&s.country===t.country})).filter(({shared:s,sameCountry:i})=>s>0||i).sort((s,i)=>i.shared-s.shared||Number(i.sameCountry)-Number(s.sameCountry)||Kb.compare(s.other.name,i.other.name)).map(({other:s})=>s)}function ea(t){const[e]=t.tags,{country:r}=t;if(!(e===void 0&&r===void 0))return{...e===void 0?{}:{genre:e},...r===void 0?{}:{country:r}}}var Xb=Object.defineProperty,Gb=Object.getOwnPropertyDescriptor,Fr=(t,e,r,s)=>{for(var i=s>1?void 0:s?Gb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&Xb(e,r,i),i};const Jb={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},bd={regular:52,compact:60},Zb=t=>t.radio;let qe=class extends z{constructor(){super(...arguments),this.stations=[],this.compact=!1,this.stay=!1,this.results=!1,this._currentRef=new x(this,Mh),this._status=new x(this,Rr),this._notes=new x(this,Zb)}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const r=e.closest(".ms-row")?.dataset.ref;r&&al(r,{stay:this.stay,context:this.context??{kind:"list",refs:this.stations.map(s=>s.ref)}})}render(){const t=this.compact?bd.compact:bd.regular;return c`
            <div
                class=${P({"ms-station-list":!0,"ms-rows--compact":this.compact})}
                style=${rt({"--ms-row-h":`${t}px`})}
                role="list"
                @click=${this._handleClick}
            >
                ${Jt(this.stations,e=>e.ref,e=>this._renderRow(e))}
            </div>
        `}_detail(t){this._notes.value;const e=Yp(xh(w.getState(),t.id));return e||(this.results?[t.kept?"In your stations":void 0,t.subtitle,t.format].filter(Boolean).join(" · "):t.subtitle)}_renderRow(t){const e=t.ref===this._currentRef.value,r=e&&this._status.value==="playing",s=this._detail(t);return c`
            <div
                class=${P({...Jb,"ms-row--current":e})}
                data-ref=${t.ref}
                title=${t.name}
                role="listitem"
                aria-current=${e?"true":k}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":r})} station .seed=${t.name}></ms-cover-tile>
                    ${this.compact?c`
                            <div class="rl-column rl-width-fill">
                                <button class="ms-row-main rl-text-truncate">${t.name}</button>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${s}</span>
                            </div>
                        `:c`
                            <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                                <button class="ms-row-main rl-text-truncate rl-width-fill">${t.name}</button>
                                <span class="rl-text-truncate rl-width-fill ms-text-muted">${s}</span>
                            </div>
                        `}
                </div>
                <ms-item-actions show="more" .ref=${t.ref} label=${t.name}></ms-item-actions>
            </div>
        `}};Fr([f({attribute:!1})],qe.prototype,"stations",2);Fr([f({type:Boolean})],qe.prototype,"compact",2);Fr([f({type:Boolean})],qe.prototype,"stay",2);Fr([f({attribute:!1})],qe.prototype,"context",2);Fr([f({type:Boolean})],qe.prototype,"results",2);qe=Fr([T("ms-station-list")],qe);var Qb=Object.defineProperty,t6=Object.getOwnPropertyDescriptor,yn=(t,e,r,s)=>{for(var i=s>1?void 0:s?t6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&Qb(e,r,i),i};let cs=class extends z{constructor(){super(...arguments),this.ref="",this.compact=!1,this.sheet=!1,this._kept=new x(this,Ar)}_handleListClick(t){const e=t.target;this.sheet&&e.closest(".ms-row")&&!e.closest("ms-item-actions")&&w.dispatch(ne())}_handleFindMore(){const t=rs(w.getState(),this.ref),e=t&&ea(t);e&&(this.sheet&&w.dispatch(ne()),j(Te({view:"stations",filter:e}),{dive:!0}))}render(){this._kept.value;const t=rs(w.getState(),this.ref);if(!t||!ea(t))return c`<p class="ms-text-muted rl-padding-x-m">A station added by its link has no genre or country to find others by.</p>`;const e=Wb(t,this._kept.value);return c`
            ${this.sheet?c`
                    <div class="rl-column rl-gap-xs ms-sheet-head">
                        <h2 class="rl-text-l rl-font-bold rl-text-truncate">More like ${t.name}</h2>
                        <p class="rl-text-m rl-text-truncate ms-text-muted">Your stations that share a genre or the country</p>
                    </div>
                `:k}
            <div class="rl-column rl-gap-s">
                ${e.length>0?c`<ms-station-list .stations=${e} ?compact=${this.compact} ?stay=${!this.sheet} @click=${this._handleListClick}></ms-station-list>`:c`<p class="ms-text-muted rl-padding-x-m">None of your stations share a genre or the country with this one yet.</p>`}
                <div class="ms-nav-list" role="list">
                    <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" @click=${this._handleFindMore}>
                        <span class="ms-row-icon">${wr}</span>
                        <span class="ms-row-main rl-text-truncate rl-width-fill">Find more online</span>
                        <span class="ms-row-icon ms-text-muted">${de}</span>
                    </button>
                </div>
            </div>
        `}};yn([f()],cs.prototype,"ref",2);yn([f({type:Boolean})],cs.prototype,"compact",2);yn([f({type:Boolean})],cs.prototype,"sheet",2);cs=yn([T("ms-more-like-this")],cs);const e6=1440*60*1e3,r6=6;function s6(t,e){const r=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()),s=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((s-r)/e6)}function i6(t,e,r){const s=new Date(t),i=new Date(e),n=s6(s,i);if(n<=0)return s.toLocaleTimeString(r,{hour:"2-digit",minute:"2-digit"});if(n===1)return"Yesterday";if(n<=r6)return s.toLocaleDateString(r,{weekday:"short"});const o=s.getFullYear()===i.getFullYear();return s.toLocaleDateString(r,o?{day:"numeric",month:"short"}:{day:"numeric",month:"short",year:"numeric"})}var n6=Object.defineProperty,o6=Object.getOwnPropertyDescriptor,Ge=(t,e,r,s)=>{for(var i=s>1?void 0:s?o6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&n6(e,r,i),i};const oo={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},_d={regular:44,compact:56},a6=4;let pe=class extends z{constructor(){super(),this.rows=[],this.compact=!1,this.viewKey="",this.stay=!1,this._atEnd=!0,this._status=new x(this,Rr),this._viewport=new Xp(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._viewport.scrollTop=Number.POSITIVE_INFINITY}willUpdate(t){t.has("viewKey")&&(this._atEnd=!0,this._viewport.scrollTop=Number.POSITIVE_INFINITY)}updated(){const t=this._scroller;t&&(this._viewport.attach(t),this._atEnd&&(t.scrollTop=t.scrollHeight))}get _rowHeight(){return this.compact?_d.compact:_d.regular}_handleScroll(){this._viewport.handleScroll();const t=this._scroller;t&&(this._atEnd=t.scrollHeight-t.scrollTop-t.clientHeight<=a6)}_handleLatest(){this._atEnd=!0,this._scroller&&(this._scroller.scrollTop=this._scroller.scrollHeight)}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const r=e.closest(".ms-row"),{track:s,ref:i}=r?.dataset??{};s?rl(s,{stay:this.stay}):i&&G(i)?.kind==="video"?cf(i,{stay:this.stay}):i&&al(i,{stay:this.stay})}_renderRow(t,e,r,s){const i=i6(t.playedAt,r);if(t.kind==="station")return this._renderStation(t,t.station,e,i,s);if(t.kind==="video")return this._renderVideo(t,t.video,e,i,s);const{track:n}=t,o=t.current?c`<span class=${P({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":s})}>${os}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${vr}</span>`,a=c`<ms-item-actions show="more" .ref=${Lt(n.id)} label=${n.title}></ms-item-actions>`,l=P({...oo,"ms-row--current":t.current});return this.compact?c`
                <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":k}>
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
            <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":k}>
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
        `}_renderStation(t,e,r,s,i){const n=P({...oo,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&i})} station .seed=${e.name}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.name}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${r} aria-setsize=${this.rows.length} aria-current=${t.current?"true":k}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        ${o}
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${e.name}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${["Live radio",s].join(" · ")}</span>
                        </div>
                    </div>
                    ${a}
                </div>
            `:c`
            <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${r} aria-setsize=${this.rows.length} aria-current=${t.current?"true":k}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    ${o}
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${e.name}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">Live radio</span>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${e.subtitle}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-when rl-text-m ms-text-muted">${s}</span>
                    ${a}
                </div>
            </div>
        `}_renderVideo(t,e,r,s,i){const n=P({...oo,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&i})} video .seed=${e.title} .icon=${e.thumbnail}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.title}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${r} aria-setsize=${this.rows.length} aria-current=${t.current?"true":k}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        ${o}
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${e.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[e.artist??e.channel,s].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${a}
                </div>
            `:c`
            <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${r} aria-setsize=${this.rows.length} aria-current=${t.current?"true":k}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    ${o}
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${e.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${e.artist??"–"}</span>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">YouTube</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-when rl-text-m ms-text-muted">${s}</span>
                    ${a}
                </div>
            </div>
        `}render(){const t=this._status.value==="playing",e=this._rowHeight,{first:r,end:s}=this._viewport.range,i=Date.now();return c`
            <div class=${P({"ms-recent-list":!0,"ms-rows--compact":this.compact,"rl-column":!0})} style=${rt({"--ms-row-h":`${e}px`})}>
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${rt({height:`${this.rows.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${rt({transform:`translateY(${r*e}px)`})}>
                            ${Jt(this.rows.slice(r,s),n=>n.key,(n,o)=>this._renderRow(n,r+o+1,i,t))}
                        </div>
                    </div>
                </div>
                ${this._atEnd?k:c`
                    <button class="ms-latest-btn rl-row rl-nowrap rl-gap-xs" @click=${this._handleLatest}>
                        ${u4}
                        Latest
                    </button>
                `}
            </div>
        `}};Ge([f({attribute:!1})],pe.prototype,"rows",2);Ge([f({type:Boolean})],pe.prototype,"compact",2);Ge([f({attribute:"view-key"})],pe.prototype,"viewKey",2);Ge([f({type:Boolean})],pe.prototype,"stay",2);Ge([D()],pe.prototype,"_atEnd",2);Ge([B(".ms-row-scroller")],pe.prototype,"_scroller",2);pe=Ge([T("ms-recent-list")],pe);var l6=Object.defineProperty,c6=Object.getOwnPropertyDescriptor,Dr=(t,e,r,s)=>{for(var i=s>1?void 0:s?c6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&l6(e,r,i),i};const d6={folder:{label:"This folder",short:"Folder"},artist:{label:"Artist",short:"Artist"},channel:{label:"Channel",short:"Channel"},similar:{label:"More like this",short:"More like this"},playlists:{label:"Playlists",short:"Lists"},favorites:{label:"Favorites",short:"Favs"},recent:{label:"Recent",short:"Recent"}},xd=t=>t.map(e=>({kind:"track",track:e}));function u6(t){return`${t.toLocaleString()} ${t===1?"track":"tracks"}`}function df(t){return t.by==="artist"?`by ${t.label}`:`from ${t.label}`}function h6(t){return t?`No favorites ${df(t)} yet`:"No favorites yet"}function p6(t){return t?`Nothing ${df(t)} played yet`:"Nothing played yet"}let Ye=class extends z{constructor(){super(...arguments),this.compact=!1,this._tab=Nb(sessionStorage),this._favoritesScope="narrowed",this._recentScope="all",this._confirmingClear=!1,this._now=new x(this,we),this._siblings=new x(this,Iw),this._albums=new x(this,Fw),this._channel=new x(this,Dw),this._playlists=new x(this,Bw),this._favorites=new x(this,dp),this._narrowedFavorites=new x(this,jw),this._favoritesNarrowing=new x(this,cp),this._favoriteStations=new x(this,mh),this._recent=new x(this,Ya),this._narrowedRecent=new x(this,Vw),this._recentNarrowing=new x(this,lp),this._stored=new x(this,np),this._awaitsListing=new x(this,ip)}_select(t){this._tab=t,Vb(sessionStorage,t)}_handleKeydown(t){const e=this._now.value;if(!e)return;const r=md(e.kind),s=r.indexOf(gd(this._tab,e.kind)),i=t.key==="ArrowRight"?s+1:t.key==="ArrowLeft"?s-1:t.key==="Home"?0:t.key==="End"?r.length-1:void 0;i!==void 0&&(t.preventDefault(),this._select(r[(i+r.length)%r.length]),this.updateComplete.then(()=>this.querySelector("[role=tab][aria-selected=true]")?.focus()))}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){w.dispatch(sp()),this._confirmingClear=!1}render(){const t=this._now.value;if(!t)return k;const e=gd(this._tab,t.kind);return c`
            <div class="ms-sense rl-column">
                <div class="ms-sense-strip rl-row rl-nowrap rl-gap-xs" role="tablist" aria-label="What to play next" @keydown=${this._handleKeydown}>
                    ${md(t.kind).map(r=>this._renderTab(r,r===e,t))}
                </div>
                <div class="ms-sense-panel rl-column rl-height-fill" role="tabpanel" id="ms-sense-panel" aria-labelledby="ms-sense-tab-${e}">
                    ${this._renderPanel(e,t)}
                </div>
            </div>
        `}_renderTab(t,e,r){const s=d6[t],i=t==="artist"&&r.kind==="track"?r.track.artist:t==="channel"&&r.kind==="video"?r.video.channel:void 0,n=i&&!this.compact?i:this.compact?s.short:s.label;return c`
            <button
                class=${P({"ms-sense-tab":!0,"ms-sense-tab--selected":e})}
                role="tab"
                id="ms-sense-tab-${t}"
                aria-selected=${e?"true":"false"}
                aria-controls="ms-sense-panel"
                tabindex=${e?"0":"-1"}
                @click=${()=>this._select(t)}
            ><span class="rl-text-truncate">${n}</span></button>
        `}_renderPanel(t,e){switch(t){case"folder":return e.kind==="track"?this._renderFolder(e.track):k;case"artist":return e.kind==="track"?this._renderArtist(e.track):k;case"channel":return e.kind==="video"?this._renderChannel(e.video.channel):k;case"similar":return this._renderSimilar(e);case"playlists":return this._renderPlaylists();case"favorites":return e.kind==="station"?this._renderFavoriteStations():this._renderFavorites();case"recent":return this._renderRecent()}}_renderTrackList(t,e,r){return c`
            <ms-folder-view
                class="rl-height-fill"
                .rows=${t}
                ?compact=${this.compact}
                view-key=${e}
                reveal=${r.id}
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
        `}_renderFolder(t){return this._renderTrackList(xd(this._siblings.value),`sense/folder/${t.folderKey}`,t)}_renderArtist(t){const e=this._albums.value;if(e.length===0)return this._renderEmpty("No artist known for this track","A file named “Artist - Title” gives its artist. Reading the tags will find more.");const r=e.flatMap(s=>[{kind:"heading",key:s.key,title:[s.year,s.name].filter(i=>i!==void 0).join(" · "),detail:u6(s.tracks.length)},...xd(s.tracks)]);return this._renderTrackList(r,`sense/artist/${t.artist?.toLowerCase()??""}`,t)}_renderChannel(t){const e=this._channel.value;return e.length===0?this._renderEmpty(`No other videos from ${t}`,"Videos you add from this channel show up here."):this._renderItems(e.map(r=>({ref:r.ref})))}_renderSimilar(t){return t.kind!=="station"?k:c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-padding-y-s">
                    <ms-more-like-this .ref=${t.station.ref} ?compact=${this.compact}></ms-more-like-this>
                </div>
            </div>
        `}_renderPlaylists(){const t=this._playlists.value;return t.length===0?this._renderEmpty("Not in a playlist yet","Use ⋯ › Add to playlist to put it in one. Each playlist it is in shows up here."):c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-column rl-gap-l rl-padding-y-s">
                    ${Jt(t,e=>e.id,e=>c`
                        <section class="rl-column rl-gap-xs" aria-labelledby="ms-sense-list-${e.id}">
                            <h3 id="ms-sense-list-${e.id}" class="ms-section-title rl-row rl-nowrap rl-gap-s rl-text-s rl-padding-x-m">
                                <span class="rl-font-bold rl-text-uppercase rl-text-truncate">${e.name}</span>
                                <span class="ms-text-muted">${qa(e)}</span>
                            </h3>
                            <ms-item-list
                                .items=${e.entries}
                                .context=${ta(e)}
                                playlist-id=${e.id}
                                ?compact=${this.compact}
                                stay
                            ></ms-item-list>
                        </section>
                    `)}
                </div>
            </div>
        `}_renderFavorites(){const t=this._favoritesNarrowing.value,e=t?this._favoritesScope:"all",r=t?this._renderChips(t,e,["narrowed","all"],"All favorites",n=>{this._favoritesScope=n}):k,s=e==="narrowed"?this._narrowedFavorites.value:this._favorites.value,i=s.length>0?this._renderItems(s):this._renderEmpty(h6(e==="narrowed"?t:void 0),"Tap the heart to add one.");return c`
            ${E(t,()=>c`<div class="ms-chips rl-row rl-gap-s rl-padding-x-m rl-padding-y-s">${r}</div>`)}
            ${i}
        `}_renderFavoriteStations(){const t=this._favoriteStations.value;return t.length===0?this._renderEmpty("No favorite stations yet","Tap the heart to add one."):this._renderItems(t.map(e=>({ref:e})))}_renderRecent(){const t=this._recentNarrowing.value,e=t?this._recentScope:"all",r=e==="narrowed"?this._narrowedRecent.value:this._recent.value,s=this._stored.value>0,i=this._awaitsListing.value,n=r.length>0?c`<ms-recent-list class="rl-height-fill" .rows=${r} ?compact=${this.compact} view-key=${e==="all"?"all":t?.label??""} stay></ms-recent-list>`:i?k:this._renderEmpty(p6(e==="narrowed"?t:void 0),"What you play shows up here once you’ve listened for 15 seconds, or 30 to a station.");let o=k;return this._confirmingClear&&s?o=c`<div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">${rf(this._handleCancelClear,this._handleClear,"s")}</div>`:(t||s)&&(o=c`
                <div class="ms-chips rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-s">
                    <div class="rl-row rl-gap-s rl-width-fill">
                        ${t?this._renderChips(t,e,["all","narrowed"],"All recent",a=>{this._recentScope=a}):k}
                    </div>
                    ${E(s,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                </div>
            `),c`${o}${E(i,()=>c`<ms-scan-status></ms-scan-status>`)}${n}`}_renderChips(t,e,r,s,i){const n={narrowed:t.label,all:s};return c`
            <div class="rl-row rl-gap-s" role="radiogroup">
                ${r.map(o=>c`
                    <button
                        class=${P({"ms-chip":!0,"ms-chip--on":o===e})}
                        role="radio"
                        aria-checked=${o===e?"true":"false"}
                        @click=${()=>i(o)}
                    ><span class="rl-text-truncate">${n[o]}</span></button>
                `)}
            </div>
        `}};Dr([f({type:Boolean})],Ye.prototype,"compact",2);Dr([D()],Ye.prototype,"_tab",2);Dr([D()],Ye.prototype,"_favoritesScope",2);Dr([D()],Ye.prototype,"_recentScope",2);Dr([D()],Ye.prototype,"_confirmingClear",2);Ye=Dr([T("ms-sense-tabs")],Ye);var f6=Object.defineProperty,m6=Object.getOwnPropertyDescriptor,uf=(t,e,r,s)=>{for(var i=s>1?void 0:s?m6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&f6(e,r,i),i};const g6={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let ra=class extends z{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Tr),this._station=new x(this,Oh),this._order=new x(this,Or)}_handlePrevious(){w.dispatch(fn())}_handleNext(){w.dispatch(ns())}render(){const t=this._station.value;if(!t)return k;const e=this._player.value,{previous:r,next:s}=this._order.value;return c`
            <section class=${P({...g6,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-cover ms-cover rl-column">
                    <ms-cover-tile class="rl-height-fill" station .seed=${t.name}></ms-cover-tile>
                    <div class="ms-now-controls rl-column rl-gap-xs rl-padding-x-m rl-padding-y-s">
                        <p class="ms-now-meter rl-row rl-nowrap rl-gap-s rl-justify-center">
                            ${E(e.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class="rl-text-truncate ms-text-muted" role="status">${qp(e)}</span>
                        </p>
                        <div class="ms-now-transport rl-grid rl-gap-s">
                            <span></span>
                            <div class="rl-row rl-nowrap rl-gap-l">
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} ?disabled=${!r} aria-label="Previous station">${Ja}</button>
                                <ms-play-button large></ms-play-button>
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!s} aria-label="Next station">${Za}</button>
                            </div>
                            ${E(!this.compact,()=>c`<ms-volume-control></ms-volume-control>`)}
                        </div>
                    </div>
                </div>
                ${nl(t.name,t.subtitle||void 0,t.ref)}
                ${E(e.status==="error",()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${E4}</div>`)}
            </section>
        `}};uf([f({type:Boolean})],ra.prototype,"compact",2);ra=uf([T("ms-station-now-playing")],ra);var v6=Object.defineProperty,w6=Object.getOwnPropertyDescriptor,ll=(t,e,r,s)=>{for(var i=s>1?void 0:s?w6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&v6(e,r,i),i};const y6={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let ki=class extends z{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Tr),this._video=new x(this,zh)}updated(){this._stage&&this.isConnected&&ar().dock(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._stage&&ar().undock(this._stage)}render(){const t=this._video.value;if(!t)return k;const e=this._player.value,r=e.status==="error"?Rb[e.error??"playback-failed"]??sf:void 0;return c`
            <section class=${P({...y6,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-video rl-frame">
                    <div class="ms-video-stage" role="img" aria-label="The video, ${t.title}"></div>
                    ${E(e.status==="idle"||e.status==="error",()=>c`<ms-play-button large></ms-play-button>`)}
                </div>
                ${nl(t.title,t.artist??t.channel,t.ref)}
                ${E(r,()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${r}</div>`)}
            </section>
        `}};ll([f({type:Boolean})],ki.prototype,"compact",2);ll([B(".ms-video-stage")],ki.prototype,"_stage",2);ki=ll([T("ms-video-now-playing")],ki);var b6=Object.defineProperty,_6=Object.getOwnPropertyDescriptor,hf=(t,e,r,s)=>{for(var i=s>1?void 0:s?_6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&b6(e,r,i),i};let sa=class extends z{constructor(){super(...arguments),this._now=new x(this,we),this._recent=new x(this,Ya),this._awaitsListing=new x(this,ip),this._stored=new x(this,np),this._awaitingLibrary=new x(this,aw),this._connection=new x(this,Bt),this._compact=new gr(this,bs),this._sideBySide=new gr(this,Xy),this._confirmingClear=!1}updated(){this._connection.value==="connected"&&w.dispatch(ss())}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){w.dispatch(sp()),this._confirmingClear=!1}render(){const t=this._now.value;return c`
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
        `}_renderTop(t,e){switch(t.kind){case"track":return c`<ms-now-playing ?compact=${e}></ms-now-playing>`;case"video":return c`<ms-video-now-playing ?compact=${e}></ms-video-now-playing>`;case"station":return c`<ms-station-now-playing ?compact=${e}></ms-station-now-playing>`}}_renderLoading(){return c`<p class="ms-text-muted rl-text-center rl-padding-y-2xl" role="status">Loading your library…</p>`}_renderNothing(){const t=this._recent.value,e=this._awaitsListing.value,r=this._stored.value>0;return t.length===0&&!e?c`<div class="rl-column rl-height-fill">${Ue("Nothing playing")}</div>`:c`
            <div class="ms-player-body rl-column rl-gap-m rl-padding-y-m rl-height-fill">
                <p class="ms-text-muted rl-text-center rl-padding-x-m rl-padding-y-l">Nothing playing</p>
                <section class="ms-player-recent rl-column rl-height-fill" aria-labelledby="ms-player-recent">
                    <div class="rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-xs">
                        <h2 id="ms-player-recent" class="ms-section-title rl-width-fill rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">Recent</h2>
                        ${E(r&&!this._confirmingClear,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                    </div>
                    ${E(r&&this._confirmingClear,()=>c`
                        <div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">${rf(this._handleCancelClear,this._handleClear,"s")}</div>
                    `)}
                    ${E(e,()=>c`<ms-scan-status></ms-scan-status>`)}
                    ${E(t.length>0,()=>c`<ms-recent-list class="rl-height-fill" .rows=${t} ?compact=${this._compact.matches} stay></ms-recent-list>`)}
                </section>
            </div>
        `}};hf([D()],sa.prototype,"_confirmingClear",2);sa=hf([T("ms-player-page")],sa);const Cd=new WeakSet;function cl(t){if(!(t.reveal===void 0||Cd.has(t)))return Cd.add(t),t.reveal}function dl(t,e){if(!t||!e)return;const r=t.getBoundingClientRect(),{top:s,bottom:i}=e.getBoundingClientRect();s>=r.top&&i<=r.bottom||(t.scrollTop+=s-r.top-(r.height-(i-s))/2)}var x6=Object.defineProperty,C6=Object.getOwnPropertyDescriptor,ul=(t,e,r,s)=>{for(var i=s>1?void 0:s?C6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&x6(e,r,i),i};let Si=class extends z{constructor(){super(...arguments),this.route={page:"playlists"},this._playlists=new x(this,Mr),this._inputs=new x(this,wn),this._connection=new x(this,Bt),this._compact=new gr(this,bs)}get _playlistId(){return this.route.playlistId}updated(t){if(this._connection.value==="connected"&&w.dispatch(ss()),!t.has("route")||this.route.playlistId!==void 0)return;const e=cl(this.route);e!==void 0&&dl(this._body,this.querySelector(`[data-playlist="${CSS.escape(e)}"]`))}_handleOpen(t){const e=t.currentTarget.dataset.playlist;e&&j(Re(e),{dive:!0})}_handleBack(){Ca(Re())}_handleMenu(){const t=this._playlistId;t&&w.dispatch(Tt({kind:"playlist-menu",playlistId:t}))}_handleConnect(){kr(Hi("library"))}_handlePlay(){const t=ce(w.getState(),this._playlistId);if(!t)return;const e=t.entries.map(s=>s.ref),r=jb(e,s=>ft(w.getState(),s).available);r&&(w.dispatch(vi({ref:r,context:ta(t)})),j("/player"))}render(){const t=this._playlistId;if(t===void 0)return this._renderList();const e=this._playlists.value.find(r=>r.id===t);return e?this._renderPlaylist(e):this._renderMissing()}_renderList(){const t=this._playlists.value,e=t.length===1;return c`
            <div class="ms-playlists rl-column">
                ${Ft({title:"Playlists"})}
                <div class="ms-playlists-body rl-column rl-gap-0 rl-height-fill rl-scroll">
                    <div class="ms-nav-list" role="list">
                        ${Jt(t,r=>r.id,r=>this._renderRow(r))}
                    </div>
                    ${E(e,()=>Ue("No playlists",{label:"+ New playlist",section:"playlist"}))}
                </div>
            </div>
        `}_renderRow(t){const e=It(t),r=t.entries.length;return c`
            <button class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-playlist=${t.id} @click=${this._handleOpen}>
                <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class=${P({"ms-row-lead":!0,"ms-row-icon":!0,"ms-row-heart--on":e})}>${e?_s:zr}</span>
                    <span class="ms-row-main rl-text-truncate rl-width-fill">${t.name}</span>
                </span>
                <span class="ms-playlist-count ms-text-muted" aria-label="${r.toLocaleString()} ${r===1?"item":"items"}">${r.toLocaleString()}</span>
                <span class="ms-row-icon">${de}</span>
            </button>
        `}_renderPlaylist(t){this._inputs.value;const e=It(t),{entries:r}=t,s=w.getState(),i=r.some(a=>ft(s,a.ref).available),n=r.some(a=>{const l=ft(s,a.ref);return!l.available&&l.reason==="not-connected"}),o=Ft({back:{label:"Playlists",path:Re()},title:t.name,actions:E(!e,()=>c`<button class="ms-icon-btn" aria-label="Actions for ${t.name}" @click=${this._handleMenu}>${Dp}</button>`)});return t.entries.length===0?c`
                <div class="ms-playlists rl-column">
                    ${o}
                    <div class="rl-column rl-height-fill rl-scroll">${Ue(e?"No favorites":"Nothing in this playlist")}</div>
                </div>
            `:c`
            <div class="ms-playlists rl-column">
                ${o}
                <div class="rl-height-fill rl-scroll">
                    <div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">
                        <p class="rl-text-m ms-text-muted">${qa(t)}</p>
                        <div><wa-button variant="brand" size="s" ?disabled=${!i} @click=${this._handlePlay}><span slot="start">${vr}</span>Play</wa-button></div>
                    </div>
                    ${E(n&&this._connection.value!=="restoring",()=>c`
                        <div class="ms-notice rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="status">
                            <span class="rl-text-m rl-width-fill">Some tracks here are in your Dropbox, which isn’t connected.</span>
                            <wa-button size="s" @click=${this._handleConnect}>Connect</wa-button>
                        </div>
                    `)}
                    <ms-item-list
                        .items=${r}
                        .context=${ta(t)}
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
        `}};ul([f({attribute:!1})],Si.prototype,"route",2);ul([B(".ms-playlists-body")],Si.prototype,"_body",2);Si=ul([T("ms-playlists-page")],Si);var $6=Object.defineProperty,k6=Object.getOwnPropertyDescriptor,bn=(t,e,r,s)=>{for(var i=s>1?void 0:s?k6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&$6(e,r,i),i};let ds=class extends z{constructor(){super(...arguments),this.route={page:"radio"},this.compact=!1,this._stations=new x(this,Uv)}updated(t){if(!t.has("route"))return;const e=cl(this.route);e!==void 0&&this._reveal(e)}async _reveal(t){await Promise.all([...this.querySelectorAll("ms-station-list")].map(e=>e.updateComplete)),dl(this._body,this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`))}render(){const{favorites:t,others:e,context:r}=this._stations.value;return c`
            <div class="ms-radio rl-column">
                ${Ft({title:"Radio"})}
                <div class="ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.length+e.length>0?c`
                            ${this._renderSection("favorites","Favorites",t,r)}
                            ${this._renderSection("yours",t.length>0?"Other stations":"Your stations",e,r)}
                        `:Ue("No radio stations",{label:"+ Add station",section:"radio"})}
                </div>
            </div>
        `}_renderSection(t,e,r,s){return r.length===0?k:c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-radio-${t}">
                <h2 id="ms-radio-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                    ${e} · ${r.length.toLocaleString()}
                </h2>
                <ms-station-list .stations=${r} .context=${s} ?compact=${this.compact}></ms-station-list>
            </section>
        `}};bn([f({attribute:!1})],ds.prototype,"route",2);bn([f({type:Boolean})],ds.prototype,"compact",2);bn([B(".ms-radio-body")],ds.prototype,"_body",2);ds=bn([T("ms-radio-source")],ds);const S6="https://all.api.radio-browser.info/json/servers",L6=100,A6=100,E6=1e4;class Li extends Error{constructor(){super("No server of the station directory answered."),this.name="DirectoryUnavailableError"}}class T6{constructor(e){this._deps=e}async stations(e){const r=new URLSearchParams({hidebroken:"true",is_https:"true",order:"votes",reverse:"true",limit:String(L6)});e.name&&r.set("name",e.name),e.country&&r.set("countrycode",e.country),e.genre&&(r.set("tag",e.genre),r.set("tagExact","true")),e.language&&(r.set("language",e.language),r.set("languageExact","true"));const s=await this._get("/json/stations/search",r);return M6(s)}async countries(){const e=await this._get("/json/countries",new URLSearchParams({hidebroken:"true",order:"name"}));return ao(e,"iso_3166_1").filter(r=>/^[A-Z]{2}$/.test(r.key))}async genres(){return ao(await this._get("/json/tags",$d()),"name")}async languages(){return ao(await this._get("/json/languages",$d()),"name")}async _get(e,r){const s=await this._serverList(),i=this._preferred&&s.includes(this._preferred)?[this._preferred,...s.filter(n=>n!==this._preferred)]:s;for(const n of i){const o=await this._fetchJson(`https://${n}${e}?${r}`);if(o!==void 0)return this._preferred=n,o}throw new Li}_serverList(){return this._servers??=this._fetchJson(S6).then(e=>{const r=Array.isArray(e)?[...new Set(e.map(s=>s?.name).filter(R6))]:[];if(r.length===0)throw new Li;return P6(r,this._deps.random??Math.random)}),this._servers.catch(()=>{this._servers=void 0}),this._servers}async _fetchJson(e){try{const r=await this._deps.fetch(e,{signal:AbortSignal.timeout(E6)});return r.ok?await r.json():void 0}catch{return}}}function $d(){return new URLSearchParams({hidebroken:"true",order:"stationcount",reverse:"true",limit:String(A6)})}function R6(t){return typeof t=="string"&&/^[a-z0-9-]+\.api\.radio-browser\.info$/.test(t)}function P6(t,e){const r=[...t];for(let s=r.length-1;s>0;s--){const i=Math.floor(e()*(s+1));[r[s],r[i]]=[r[i],r[s]]}return r}function ao(t,e){return Array.isArray(t)?t.flatMap(r=>{const s=r??{},i=typeof s[e]=="string"?s[e].trim():"",n=typeof s.stationcount=="number"?s.stationcount:0;return i&&n>0?[{key:i,count:n}]:[]}):[]}function M6(t){if(!Array.isArray(t))return[];const e=new Set;return t.flatMap(r=>{const s=O6(r);return!s||e.has(s.id)?[]:(e.add(s.id),[s])})}const Se=t=>typeof t=="string"?t.trim():"";function kd(t){return[...new Set(Se(t).toLowerCase().split(",").map(e=>e.trim()).filter(Boolean))]}function O6(t){const e=t??{},r=Se(e.stationuuid),s=es(Se(e.url_resolved));if(!r||e.lastcheckok!==1||s?.protocol!=="https:")return;const i=Se(e.countrycode).toUpperCase(),n=Se(e.codec),o=typeof e.bitrate=="number"&&e.bitrate>0?e.bitrate:void 0,a=es(Se(e.homepage)),[l]=kd(e.language);return{id:r,name:Se(e.name)||s.hostname,streams:[s.href],isHls:e.hls===1||jo(s),source:"directory",directoryId:r,.../^[A-Z]{2}$/.test(i)?{country:i}:{},tags:kd(e.tags),...l?{language:l}:{},...n&&n.toUpperCase()!=="UNKNOWN"?{codec:n}:{},...o?{bitrate:o}:{},...a?{homepage:a.href}:{}}}let Sd;function Ld(){return Sd??=new T6({fetch:(t,e)=>fetch(t,e)}),Sd}var z6=Object.defineProperty,I6=Object.getOwnPropertyDescriptor,Je=(t,e,r,s)=>{for(var i=s>1?void 0:s?I6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&z6(e,r,i),i};const F6=400,lo=new Map;function Ad(t,e){let r=lo.get(t);return r||(r=e(),lo.set(t,r),r.catch(()=>lo.delete(t))),r}const Qs={countries:"Countries",genres:"Genres",languages:"Languages"};function ia(t){return t.charAt(0).toUpperCase()+t.slice(1)}function D6(t){return[t.genre&&ia(t.genre),t.country&&vs(t.country),t.language&&ia(t.language)].filter(Boolean).join(" · ")}function B6(t){if(t.view==="find")return{label:"Add",path:Hi("radio")};if(t.view==="stations"){const e=Object.keys(t.filter),r=e.length!==1?void 0:e[0]==="country"?"countries":e[0]==="genre"?"genres":"languages";if(r)return{label:Qs[r],path:Te({view:"list",list:r})}}return{label:"Find stations online",path:Te({view:"find"})}}function N6(){return fu().get("q")?.trim()??""}let fe=class extends z{constructor(){super(...arguments),this.view={view:"find"},this.compact=!1,this._typed="",this._query="",this._stations={state:"idle"},this._list={state:"idle"},this._kept=new x(this,Ar),this._repick={handleEvent:t=>this._handleRepick(t),capture:!0},this._request=0}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._searchTimer)}willUpdate(t){t.has("view")&&this._open()}_open(){clearTimeout(this._searchTimer);const{view:t}=this;switch(t.view){case"find":this._query=N6(),this._typed=this._query,this._search(this._query);break;case"list":this._loadList(t.list);break;case"stations":this._loadStations(t.filter);break}}_search(t){t?this._loadStations({name:t}):(this._request+=1,this._stations={state:"idle"})}async _loadStations(t){const e=++this._request;this._stations={state:"loading"};try{const r=await Ad(`stations:${JSON.stringify(t)}`,()=>Ld().stations(t));if(e!==this._request)return;w.dispatch(Ac(r)),this._stations={state:"done",value:r}}catch(r){if(!(r instanceof Li))throw r;e===this._request&&(this._stations={state:"unavailable"})}}async _loadList(t){const e=++this._request;this._list={state:"loading"};try{const r=Ld(),s=await Ad(`list:${t}`,()=>t==="countries"?r.countries():t==="genres"?r.genres():r.languages());e===this._request&&(this._list={state:"done",value:s})}catch(r){if(!(r instanceof Li))throw r;e===this._request&&(this._list={state:"unavailable"})}}_handleInput(t){this._typed=t.target.value??"";const e=this._typed.trim();e!==this._query&&(this._query=e,clearTimeout(this._searchTimer),this._searchTimer=setTimeout(()=>this._sendSearch(),F6))}_handleKeydown(t){t.key==="Enter"&&(clearTimeout(this._searchTimer),this._sendSearch())}_sendSearch(){const t=this._query,e=Te({view:"find"})+(t?`?${new URLSearchParams({q:t})}`:"");history.replaceState(history.state,"",Rt(e)),this._search(t)}_handleWay(t){const e=t.currentTarget.dataset.list;j(Te({view:"list",list:e}),{dive:!0})}_handleEntry(t){const e=t.currentTarget.dataset.key??"";if(this.view.view!=="list"||!e)return;const r=this.view.list==="countries"?{country:e}:this.view.list==="genres"?{genre:e}:{language:e};j(Te({view:"stations",filter:r}),{dive:!0})}_handleRepick(t){const e=t.target.closest(".ms-row")?.dataset.ref;if(!e||this._stations.state!=="done")return;const r=this._stations.value.find(s=>gs(s.id)===e);r&&w.getState().radio.found[r.id]===void 0&&w.dispatch(Ac([r]))}_handleRetry(){this._open()}render(){const{view:t}=this,e=t.view==="find"?"Find stations online":t.view==="list"?Qs[t.list]:D6(t.filter);return c`
            <div class="ms-radio rl-column">
                ${Ft({back:B6(t),title:e})}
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
                    <span slot="start" class="ms-top-search-icon">${wr}</span>
                </wa-input>
                <div class="ms-directory-ways rl-row rl-gap-s" role="list" aria-label="Browse the directory">
                    ${Object.keys(Qs).map(t=>c`
                        <button class="ms-show-all rl-row rl-nowrap rl-gap-xs" role="listitem" data-list=${t} @click=${this._handleWay}>
                            ${Qs[t]} ${de}
                        </button>
                    `)}
                </div>
            </div>
            ${this._query?c`
                    <section class="rl-column rl-gap-xs" aria-labelledby="ms-directory-results">
                        <h2 id="ms-directory-results" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">Results</h2>
                        ${this._renderAnswer(this._stations,t=>this._renderResults(t,`No stations called “${this._query}”.`))}
                    </section>
                `:k}
        `}_renderList(){return this._renderAnswer(this._list,t=>{if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-m">The directory lists none.</p>`;const e=this.view.view==="list"&&this.view.list==="countries",r=t.map(s=>({...s,name:e?vs(s.key):ia(s.key)}));return e&&r.sort((s,i)=>s.name.localeCompare(i.name)),c`
                <div class="ms-nav-list" role="list">
                    ${Jt(r,s=>s.key,s=>c`
                        <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-key=${s.key} @click=${this._handleEntry}>
                            <span class="ms-row-main rl-text-truncate rl-width-fill">${s.name}</span>
                            <span class="ms-row-icon ms-text-muted">${de}</span>
                        </button>
                    `)}
                </div>
            `})}_renderStations(){return this._renderAnswer(this._stations,t=>this._renderResults(t,"The directory has no stations here that play in a browser."))}_renderResults(t,e){if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-m">${e}</p>`;const r=new Map(this._kept.value.map(i=>[i.id,i])),s=t.map(i=>r.get(i.id)??Da(i,!1));return c`<ms-station-list .stations=${s} ?compact=${this.compact} results @click=${this._repick}></ms-station-list>`}_renderAnswer(t,e){switch(t.state){case"idle":return k;case"loading":return c`
                    <div class="rl-column rl-align-center rl-padding-y-xl" role="status" aria-label="Asking the directory">
                        <wa-spinner class="ms-page-spinner"></wa-spinner>
                    </div>
                `;case"unavailable":return c`
                    <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="alert">
                        <p>The station directory isn’t answering. Check your connection, or try again later. Your stations still play.</p>
                        <div><wa-button size="s" @click=${this._handleRetry}>Try again</wa-button></div>
                    </div>
                `;case"done":return e(t.value)}}};Je([f({attribute:!1})],fe.prototype,"view",2);Je([f({type:Boolean})],fe.prototype,"compact",2);Je([D()],fe.prototype,"_typed",2);Je([D()],fe.prototype,"_query",2);Je([D()],fe.prototype,"_stations",2);Je([D()],fe.prototype,"_list",2);fe=Je([T("ms-station-directory")],fe);function V6(t,e){const r=le(e).split(/\s+/).filter(Boolean);return r.length===0?[]:t.filter(s=>{const i=Oa([s.name,s.subtitle,...s.tags,s.country&&vs(s.country)]);return r.every(n=>i.includes(n))})}function j6(t,e){const r=le(e).split(/\s+/).filter(Boolean);return r.length===0?[]:t.filter(s=>{const i=le([s.title,s.artist,s.channel].filter(Boolean).join(`
`));return r.every(n=>i.includes(n))})}const na=200;function Ed(t){return t.slice(0,na)}function U6(t){const e=le(t.query).split(/\s+/).filter(Boolean),r=s=>e.length>0&&e.every(i=>le(s).includes(i));return{dropbox:H6(t.dropbox,t.query,e.length>0),radio:{matches:V6(t.stations,t.query)},youtube:{matches:j6(t.videos,t.query)},playlists:{matches:t.playlists.filter(s=>r(s.name))}}}function H6({connection:t,scan:e,tracks:r},s,i){if(t!=="connected"&&t!=="restoring")return;let n="loading";return t==="connected"&&e==="done"?n="done":t==="connected"&&e==="error"&&(n="failed"),{matches:i?J1(r,s):[],state:n}}function q6(t){return t.map(e=>Lt(e.id))}var Y6=Object.defineProperty,K6=Object.getOwnPropertyDescriptor,pf=(t,e,r,s)=>{for(var i=s>1?void 0:s?K6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&Y6(e,r,i),i};const W6={loading:"Loading your library…",failed:"Couldn’t list your Dropbox library.",done:void 0};let oa=class extends z{constructor(){super(...arguments),this.compact=!1,this._query=new x(this,Qw),this._connection=new x(this,Bt),this._tracks=new x(this,fr),this._scan=new x(this,un),this._stations=new x(this,Ar),this._videos=new x(this,Er),this._playlists=new x(this,Mr)}updated(){this._connection.value==="connected"&&w.dispatch(ss())}_search(){return U6({query:this._query.value,dropbox:{connection:this._connection.value,scan:this._scan.value.status,tracks:this._tracks.value},stations:this._stations.value,videos:this._videos.value,playlists:this._playlists.value})}_handleBackdropClick(t){t.target===t.currentTarget&&_i()}_handleKeydown(t){t.key==="Escape"&&_i()}_handleOpenPlaylist(t){const e=t.currentTarget.dataset.playlist;e&&j(Re(e))}render(){const t=this._query.value.trim();return c`
            <div class="ms-search-overlay" @click=${this._handleBackdropClick} @keydown=${this._handleKeydown}>
                <div class="ms-search-panel rl-column rl-gap-xl rl-padding-y-m rl-scroll" role="region" aria-label="Search results">
                    ${t?this._renderResults():c`
                        <p class="ms-text-muted rl-padding-x-m">Search your music, stations, videos and playlists.</p>
                    `}
                </div>
            </div>
        `}_renderResults(){const{dropbox:t,radio:e,youtube:r,playlists:s}=this._search(),i=[...t?[{id:"dropbox",title:"Dropbox",refs:q6(t.matches),followsFolder:!0,note:W6[t.state]}]:[],{id:"radio",title:"Radio",refs:e.matches.map(o=>o.ref)},{id:"youtube",title:"YouTube",refs:r.matches.map(o=>o.ref)}];return i.every(o=>o.refs.length===0&&!o.note)&&s.matches.length===0?c`<p class="ms-text-muted rl-padding-x-m" role="status">Nothing matches “${this._query.value.trim()}”.</p>`:c`
            ${i.map(o=>this._renderItemGroup(o))}
            ${E(s.matches.length>0,()=>this._renderPlaylists(s.matches))}
        `}_renderGroup(t,e,r,s){const i=r>na;return c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-results-${t}">
                <h2 id="ms-results-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                    ${r>0?`${e} · ${r.toLocaleString()}`:e}
                </h2>
                ${s}
                ${E(i,()=>c`
                    <p class="rl-text-m ms-text-muted rl-padding-x-m" role="status">
                        Showing ${na.toLocaleString()} of ${r.toLocaleString()}. Type more to narrow it.
                    </p>
                `)}
            </section>
        `}_renderItemGroup(t){const{id:e,title:r,refs:s,note:i}=t;if(s.length===0&&!i)return k;const n=t.followsFolder?null:{kind:"list",refs:s},o=c`
            ${E(i,a=>c`<p class="rl-text-m ms-text-muted rl-padding-x-m" role="status">${a}</p>`)}
            ${E(s.length>0,()=>c`
                <ms-item-list
                    search
                    .items=${Ed(s).map(a=>({ref:a}))}
                    .context=${n}
                    ?compact=${this.compact}
                ></ms-item-list>
            `)}
        `;return this._renderGroup(e,r,s.length,o)}_renderPlaylists(t){const e=c`
            <div class="ms-nav-list" role="list">
                ${Jt(Ed(t),r=>r.id,r=>c`
                    <button class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-playlist=${r.id} @click=${this._handleOpenPlaylist}>
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <span class="ms-row-lead ms-row-icon">${It(r)?_s:zr}</span>
                            <span class="rl-column rl-width-fill">
                                <span class="ms-row-main rl-text-truncate">${r.name}</span>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${qa(r)}</span>
                            </span>
                        </span>
                        <span class="ms-row-icon">${de}</span>
                    </button>
                `)}
            </div>
        `;return this._renderGroup("playlists","Playlists",t.length,e)}};pf([f({type:Boolean})],oa.prototype,"compact",2);oa=pf([T("ms-search-overlay")],oa);var X6=Object.defineProperty,G6=Object.getOwnPropertyDescriptor,hl=(t,e,r,s)=>{for(var i=s>1?void 0:s?G6(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&X6(e,r,i),i};const J6=150;function Z6(t){const e=t.composedPath()[0];return e instanceof HTMLElement&&(e.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(e.tagName))}let Ai=class extends z{constructor(){super(...arguments),this.compact=!1,this._open=new x(this,vp),this._newBuild=new x(this,sh),this._title=new x(this,c3),this._wasOpen=!1,this._handleShortcut=t=>{t.key!=="/"||t.metaKey||t.ctrlKey||t.altKey||Z6(t)||(t.preventDefault(),this._handleOpen())}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this._handleShortcut)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._handleShortcut),clearTimeout(this._debounce)}updated(t){super.updated(t);const e=this._open.value;this._wasOpen&&!e&&this._field&&(clearTimeout(this._debounce),this._field.blur(),this._field.value=""),this._wasOpen=e}_handleOpen(){const t=this._field;t&&(t.hidden=!1,t.focus())}_handleFocus(){td()}_handleInput(t){const e=t.target.value??"";td(),clearTimeout(this._debounce),this._debounce=setTimeout(()=>w.dispatch(Jw(e)),J6)}_handleKeydown(t){t.key==="Escape"&&(t.preventDefault(),_i())}_handleClose(){_i()}_handleBack(){const t=this._title.value?.back;t&&Ca(t.path)}_handleSettings(){j(wo(),{dive:!0})}render(){const t=this._open.value,e=this._title.value,r=this._newBuild.value;return c`
            <header class="ms-top-bar rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-s">
                ${E(!t&&e?.back,s=>c`
                    <button class="ms-icon-btn ms-back-btn" aria-label="Back to ${s.label}" @click=${this._handleBack}>${d4}</button>
                `)}
                ${E(!t,()=>c`
                    <h1 class="ms-top-title rl-text-xl rl-font-bold rl-text-truncate rl-width-fill">${e?.text??k}</h1>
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
                    <span slot="start" class="ms-top-search-icon">${wr}</span>
                </wa-input>
                ${t?c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Close search" @click=${this._handleClose}>${oe}</button>
                    `:c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Search everything" aria-keyshortcuts="/" @click=${this._handleOpen}>${wr}</button>
                        <button
                            class="ms-icon-btn ms-top-bar-btn ms-settings-btn"
                            aria-label=${r?"Settings, a new version is available":"Settings"}
                            @click=${this._handleSettings}
                        >
                            ${c4}
                            ${E(r,()=>c`<span class="ms-settings-badge" aria-hidden="true"></span>`)}
                        </button>
                    `}
            </header>
        `}};hl([f({type:Boolean})],Ai.prototype,"compact",2);hl([B(".ms-top-search")],Ai.prototype,"_field",2);Ai=hl([T("ms-top-bar")],Ai);const Q6=320,t_=240;function Td(t,e){return{width:Math.max(0,t.width-e.left-e.right),height:Math.max(0,t.height-e.top-e.bottom)}}function e_(t,e,r){const s=[{top:0,right:0,bottom:t.height-e.top+r,left:0},{top:e.bottom+r,right:0,bottom:0,left:0},{top:0,right:t.width-e.left+r,bottom:0,left:0},{top:0,right:0,bottom:0,left:e.right+r}],i=o=>{const{width:a,height:l}=Td(t,o);return a*l},n=s.filter(o=>{const{width:a,height:l}=Td(t,o);return a>=Q6&&l>=t_});return(n.length>0?n:s).reduce((o,a)=>i(a)>i(o)?a:o)}function r_(t,e,r){const{top:s,left:i,bottom:n,right:o}=e,a=Math.max(0,Math.min(r,(o-i)/2,(n-s)/2)),l=`A${a} ${a} 0 0 1`,d=`M${i+a} ${s}H${o-a}${l} ${o} ${s+a}V${n-a}${l} ${o-a} ${n}H${i+a}${l} ${i} ${n-a}V${s+a}${l} ${i+a} ${s}Z`;return`path(evenodd, "M0 0H${t.width}V${t.height}H0Z${d}")`}class s_{constructor(e,r,s=window){this._key="",this._check=()=>{this._measure()&&this._host.requestUpdate(),this._frame=this._window.requestAnimationFrame(this._check)},this._host=e,this._findArea=r,this._window=s,e.addController(this)}start(){this._frame===void 0&&(this._measure(),this._frame=this._window.requestAnimationFrame(this._check))}stop(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this.placement=void 0,this._key=""}hostDisconnected(){this.stop()}_measure(){const e=this._findArea(),r=e?this._placementFor(e):void 0,s=r?JSON.stringify(r):"";return s===this._key?!1:(this._key=s,this.placement=r,!0)}_placementFor(e){const{top:r,left:s,bottom:i,right:n}=e.getBoundingClientRect(),o={top:r,left:s,bottom:i,right:n},a={width:this._window.innerWidth,height:this._window.innerHeight};return{inset:e_(a,o,this._gapFor(a)),dimming:r_(a,o,this._radiusOf(e))}}_gapFor(e){const r=`${e.width}x${e.height}`;if(this._gap?.view!==r){const s=Number.parseFloat(this._window.getComputedStyle(this._host).getPropertyValue("--ms-box-gap"));this._gap={view:r,value:Number.isNaN(s)?0:s}}return this._gap.value}_radiusOf(e){if(this._radius?.element!==e){const r=Number.parseFloat(this._window.getComputedStyle(e).borderTopLeftRadius);this._radius={element:e,value:Number.isNaN(r)?0:r}}return this._radius.value}}var i_=Object.defineProperty,n_=Object.getOwnPropertyDescriptor,pl=(t,e,r,s)=>{for(var i=s>1?void 0:s?n_(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&i_(e,r,i),i};const o_={"ms-menu-item":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0};let Ei=class extends z{constructor(){super(...arguments),this.ref="",this._inputs=new x(this,wn),this._favorites=new x(this,Zp),this._playlists=new x(this,Mr)}_close(){w.dispatch(ne())}_handleFavorite(){w.dispatch(Jp(this.ref)),this._close()}_handleAddToPlaylist(){w.dispatch(Tt({kind:"add-to-playlist",ref:this.ref}))}_handleShowFolder(t){const e=t.currentTarget.dataset.folder??"";this._close(),j(Be(e?e.split("/"):[]))}_handleKeepStation(){w.dispatch(Gp(this.ref)),this._close()}_handleMoreLikeThis(){w.dispatch(Tt({kind:"more-like-station",ref:this.ref}))}_handleRemoveFromPlaylist(){this.playlistId&&w.dispatch(Wh({playlistId:this.playlistId,ref:this.ref})),this._close()}_handleRemoveStation(){w.dispatch(Tt({kind:"remove-station",ref:this.ref}))}_handleRemoveVideo(){w.dispatch(Tt({kind:"remove-video",ref:this.ref}))}_handleOpenOnYouTube(t){const e=t.currentTarget.dataset.url;this._close(),e&&window.open(e,"_blank","noopener,noreferrer")}_snapshot(){for(const t of this._playlists.value){const e=t.entries.find(r=>r.ref===this.ref);if(e)return e.snapshot}}render(){this._inputs.value;const t=ft(w.getState(),this.ref),e=this._favorites.value.has(this.ref),r=ce(w.getState(),this.playlistId);let i=this._snapshot()?.title||"This item",n=t.available?"":lf(t.reason);t.available&&t.kind==="track"?(i=t.track.title,n=hh(t.track)):t.available&&t.kind==="video"?(i=t.video.title,n=t.video.subtitle):t.available&&(i=t.station.name,n=`${t.station.subtitle} · Live radio`);const o=t.available&&t.kind==="video"?t.video:void 0,a=t.available&&t.kind==="station"?t.station:void 0,l=G(this.ref),d=a!==void 0&&ea(a)!==void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold rl-text-truncate">${i}</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${n}</p>
            </div>
            <div class="ms-menu rl-column" role="menu">
                ${t.available||e?this._renderEntry(e?_s:Bp,e?"Remove from favorites":"Add to favorites",this._handleFavorite):k}
                ${t.available&&ys(this.ref)?this._renderEntry(zr,"Add to playlist…",this._handleAddToPlaylist):k}
                ${t.available&&t.kind==="track"?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-folder=${t.track.folder} @click=${this._handleShowFolder}>
                            <span class="ms-menu-icon">${Qa}</span>
                            <span class="rl-text-truncate rl-width-fill">Show in folder · ${t.track.folder?t.track.folder.split("/").join(" › "):"Dropbox"}</span>
                        </button>
                    `:k}
                ${o?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-url=${o.watchUrl} @click=${this._handleOpenOnYouTube}>
                            <span class="ms-menu-icon">${Fp}</span>
                            <span class="rl-text-truncate rl-width-fill">Open on YouTube</span>
                        </button>
                    `:k}
                ${a&&!a.kept?this._renderEntry(el,"Add to my stations",this._handleKeepStation):k}
                ${d?this._renderEntry(tl,"More like this",this._handleMoreLikeThis):k}
                ${r&&!It(r)?this._renderEntry(oe,`Remove from ${r.name}`,this._handleRemoveFromPlaylist):k}
                ${a?.kept?this._renderEntry(oe,"Remove station…",this._handleRemoveStation,!0):k}
                ${l?.kind==="video"?this._renderEntry(oe,"Remove video…",this._handleRemoveVideo,!0):k}
            </div>
            ${E(o,()=>c`
                <p class="rl-text-m ms-text-muted rl-padding-x-s rl-padding-y-s">Plays while the app is open. YouTube pauses the video when the screen locks.</p>
            `)}
        `}_renderEntry(t,e,r,s=!1){return c`
            <button class=${P({...o_,"ms-menu-item--danger":s})} role="menuitem" @click=${r}>
                <span class="ms-menu-icon">${t}</span>
                <span class="rl-text-truncate rl-width-fill">${e}</span>
            </button>
        `}};pl([f()],Ei.prototype,"ref",2);pl([f({attribute:"playlist-id"})],Ei.prototype,"playlistId",2);Ei=pl([T("ms-item-menu")],Ei);var a_=Object.defineProperty,l_=Object.getOwnPropertyDescriptor,Br=(t,e,r,s)=>{for(var i=s>1?void 0:s?l_(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&a_(e,r,i),i};let Ke=class extends z{constructor(){super(...arguments),this.mode="create",this.ref="",this._name=""}connectedCallback(){super.connectedCallback(),this.mode==="rename"&&(this._name=ce(w.getState(),this.playlistId)?.name??"")}async firstUpdated(){await this._input?.updateComplete,this._input?.focus()}_handleInput(t){this._name=t.target.value??""}_handleSubmit(t){t.preventDefault();const e=this._name.trim();if(e){if(this.mode==="rename"){this.playlistId&&w.dispatch(bw({id:this.playlistId,name:e})),w.dispatch(ne());return}w.dispatch(Jh({name:e,ref:this.ref})),w.dispatch(ne())}}_handleCancel(){this.mode==="create"?w.dispatch(Tt({kind:"add-to-playlist",ref:this.ref})):w.dispatch(ne())}render(){const t=this.mode==="rename";return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSubmit}>
                <div class="rl-column rl-gap-xs ms-sheet-head">
                    <h2 class="rl-text-l rl-font-bold">${t?"Rename playlist":"New playlist"}</h2>
                    ${t?k:c`<p class="rl-text-m ms-text-muted">What you were adding goes in it.</p>`}
                </div>
                <wa-input
                    label="Name"
                    autocomplete="off"
                    maxlength=${pn}
                    .value=${this._name}
                    @input=${this._handleInput}
                ></wa-input>
                <div class="rl-row rl-gap-m ms-sheet-actions">
                    <wa-button appearance="plain" @click=${this._handleCancel}>Cancel</wa-button>
                    <wa-button type="submit" variant="brand" ?disabled=${!this._name.trim()}>${t?"Save":"Create"}</wa-button>
                </div>
            </form>
        `}};Br([f()],Ke.prototype,"mode",2);Br([f()],Ke.prototype,"ref",2);Br([f({attribute:"playlist-id"})],Ke.prototype,"playlistId",2);Br([D()],Ke.prototype,"_name",2);Br([B("wa-input")],Ke.prototype,"_input",2);Ke=Br([T("ms-playlist-name-form")],Ke);var c_=Object.defineProperty,d_=Object.getOwnPropertyDescriptor,ff=(t,e,r,s)=>{for(var i=s>1?void 0:s?d_(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&c_(e,r,i),i};let aa=class extends z{constructor(){super(...arguments),this.ref="",this._playlists=new x(this,Mr),this._inputs=new x(this,wn)}_handleToggle(t){const e=t.target.dataset.playlist;e&&w.dispatch(Gh({playlistId:e,ref:this.ref}))}_handleNew(){w.dispatch(Tt({kind:"new-playlist",ref:this.ref}))}_handleDone(){w.dispatch(ne())}render(){this._inputs.value;const t=ft(w.getState(),this.ref),e=t.available?Hv(t):"";return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold">Add to playlist</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${e}</p>
            </div>
            <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" @click=${this._handleNew}>
                <span class="ms-menu-icon">${el}</span>
                <span class="rl-width-fill">New playlist…</span>
            </button>
            <div class="ms-check-list rl-column" role="group" aria-label="Playlists">
                ${Jt(this._playlists.value,r=>r.id,r=>c`
                    <label class="ms-check-row rl-row rl-nowrap rl-gap-m">
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <input
                                type="checkbox"
                                data-playlist=${r.id}
                                .checked=${Zd(mr(r,this.ref))}
                                ?disabled=${!t.available&&!mr(r,this.ref)}
                                @change=${this._handleToggle}
                            >
                            <span class="ms-menu-icon">${It(r)?_s:zr}</span>
                            <span class="rl-text-truncate rl-width-fill">${r.name}</span>
                        </span>
                        <span class="rl-text-m ms-text-muted">${r.entries.length.toLocaleString()}</span>
                    </label>
                `)}
            </div>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button variant="brand" @click=${this._handleDone}>Done</wa-button>
            </div>
        `}};ff([f()],aa.prototype,"ref",2);aa=ff([T("ms-playlist-picker")],aa);var u_=Object.defineProperty,h_=Object.getOwnPropertyDescriptor,mf=(t,e,r,s)=>{for(var i=s>1?void 0:s?h_(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&u_(e,r,i),i};const p_={"item-menu":"Actions","add-to-playlist":"Add to playlist","new-playlist":"New playlist","playlist-menu":"Playlist actions","rename-playlist":"Rename playlist","delete-playlist":"Delete playlist","more-like-station":"More like this","remove-station":"Remove station","remove-video":"Remove video"};function f_(){const t=ar().shownOver();return t?.closest(".ms-box")??t}let la=class extends z{constructor(){super(...arguments),this._sheet=new x(this,Pc),this._playlists=new x(this,Mr),this._compact=new gr(this,bs),this._clear=new s_(this,f_)}willUpdate(){this._sheet.value?this._clear.start():this._clear.stop()}updated(){const t=this._dialog;t&&(this._sheet.value&&!t.open?t.showModal():!this._sheet.value&&t.open&&t.close())}_close(){w.dispatch(ne())}_handleDialogClose(){Pc(w.getState())&&this._close()}_handleDialogClick(t){t.target===this._dialog&&this._close()}_handleRename(){const t=this._sheet.value;t?.kind==="playlist-menu"&&w.dispatch(Tt({kind:"rename-playlist",playlistId:t.playlistId}))}_handleAskDelete(){const t=this._sheet.value;t?.kind==="playlist-menu"&&w.dispatch(Tt({kind:"delete-playlist",playlistId:t.playlistId}))}_handleDelete(){const t=this._sheet.value;t?.kind==="delete-playlist"&&(w.dispatch(_w(t.playlistId)),this._close(),Ui()===Re(t.playlistId)&&j(Re(),{replace:!0}))}_handleRemoveStation(){const t=this._sheet.value;if(t?.kind!=="remove-station")return;const e=G(t.ref);e?.kind==="station"&&w.dispatch(Va(e.id)),this._close()}_handleRemoveVideo(){const t=this._sheet.value;if(t?.kind!=="remove-video")return;const e=G(t.ref);e?.kind==="video"&&w.dispatch(ja(e.id)),this._close()}render(){const t=this._sheet.value,e=this._compact.matches,r=this._clear.placement;return c`
            <dialog
                class=${P({"ms-sheet":!0,"ms-sheet--bottom":e,"ms-sheet--clear":r!==void 0,"ms-sheet--lifted":e&&r!==void 0&&r.inset.bottom>0})}
                style=${rt(r?{"--ms-sheet-top":`${r.inset.top}px`,"--ms-sheet-right":`${r.inset.right}px`,"--ms-sheet-bottom":`${r.inset.bottom}px`,"--ms-sheet-left":`${r.inset.left}px`,"--ms-sheet-dimming":r.dimming}:{})}
                aria-label=${t?p_[t.kind]:"Sheet"}
                @close=${this._handleDialogClose}
                @click=${this._handleDialogClick}
            >
                <div class="ms-sheet-body rl-column rl-gap-m">
                    ${t?this._renderContent(t):k}
                </div>
            </dialog>
        `}_renderContent(t){switch(t.kind){case"item-menu":return c`<ms-item-menu .ref=${t.ref} .playlistId=${t.playlistId}></ms-item-menu>`;case"add-to-playlist":return c`<ms-playlist-picker .ref=${t.ref}></ms-playlist-picker>`;case"new-playlist":return c`<ms-playlist-name-form mode="create" .ref=${t.ref}></ms-playlist-name-form>`;case"rename-playlist":return c`<ms-playlist-name-form mode="rename" .playlistId=${t.playlistId}></ms-playlist-name-form>`;case"playlist-menu":return this._renderPlaylistMenu(t.playlistId);case"delete-playlist":return this._renderDeletePlaylist(t.playlistId);case"more-like-station":return c`<ms-more-like-this .ref=${t.ref} ?compact=${this._compact.matches} sheet></ms-more-like-this>`;case"remove-station":return this._renderRemoveStation(t.ref);case"remove-video":return this._renderRemoveVideo(t.ref)}}_renderPlaylistMenu(t){const e=ce(w.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold rl-text-truncate ms-sheet-head">${e?.name??"Playlist"}</h2>
            <div class="ms-menu rl-column" role="menu">
                <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" @click=${this._handleRename}>
                    <span class="ms-menu-icon">${zr}</span><span class="rl-width-fill">Rename…</span>
                </button>
                <button class="ms-menu-item ms-menu-item--danger rl-row rl-nowrap rl-gap-m" role="menuitem" @click=${this._handleAskDelete}>
                    <span class="ms-menu-icon">${oe}</span><span class="rl-width-fill">Delete…</span>
                </button>
            </div>
        `}_renderDeletePlaylist(t){const e=ce(w.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Delete “${e?.name??"this playlist"}”?</h2>
            <p class="ms-text-muted">The tracks and videos in it stay where they are; only the playlist goes. This can’t be undone.</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleDelete}>Delete playlist</wa-button>
            </div>
        `}_renderRemoveStation(t){const e=rs(w.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.name??"this station"}”?</h2>
            <p class="ms-text-muted">${e?.source==="directory"?"You can find it again online.":"You can add it again with its stream link."}</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveStation}>Remove station</wa-button>
            </div>
        `}_renderRemoveVideo(t){const e=Na(w.getState(),t),r=this._playlists.value.filter(s=>mr(s,t)).length;return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.title??"this video"}”?</h2>
            <p class="ms-text-muted">
                ${r>0?`It is in ${r===1?"a playlist":`${r} playlists`}, which will keep it, shown as removed.`:"You can add it again with its link."}
            </p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveVideo}>Remove video</wa-button>
            </div>
        `}};mf([B("dialog")],la.prototype,"_dialog",2);la=mf([T("ms-sheets")],la);function m_(t,e,r={}){const s=t.lastSyncedAt===void 0?void 0:`Last synced ${g_(t.lastSyncedAt,e,r)}.`;return t.status==="failed"?["Couldn’t sync with Dropbox. It tries again later.",s].filter(Boolean).join(" "):t.status==="synced"&&s?s:"Syncing…"}function g_(t,e,{locale:r,timeZone:s}){const i=new Intl.DateTimeFormat(r,{dateStyle:"short",timeZone:s});return i.format(t)===i.format(e)?`at ${new Intl.DateTimeFormat(r,{timeStyle:"short",timeZone:s}).format(t)}`:`on ${new Intl.DateTimeFormat(r,{dateStyle:"medium",timeStyle:"short",timeZone:s}).format(t)}`}const v_="0.1.0";var w_=Object.defineProperty,y_=Object.getOwnPropertyDescriptor,gf=(t,e,r,s)=>{for(var i=s>1?void 0:s?y_(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&w_(e,r,i),i};const b_={"rl-column":!0,"rl-gap-m":!0,"rl-padding-l":!0,"rl-radius-m":!0},__=[{value:"system",label:"System"},{value:"dark",label:"Dark"},{value:"light",label:"Light"}];let ca=class extends z{constructor(){super(...arguments),this._newBuild=new x(this,sh),this._connection=new x(this,Bt),this._account=new x(this,th),this._sync=new x(this,n3),this._scan=new x(this,un),this._theme=Pd()}_handleClose(){Ca(hr)}connectedCallback(){super.connectedCallback(),w.dispatch(or()),w.dispatch(yp()),this._stopFollowingTheme=bf(t=>{this._theme=t})}disconnectedCallback(){super.disconnectedCallback(),this._stopFollowingTheme?.(),this._stopFollowingTheme=void 0}_handleReload(){location.reload()}_handleRefresh(){w.dispatch(Kt())}_handleDisconnect(){w.dispatch(ct())}_handleThemeChange(t){const{value:e}=t.target;this._theme=_f(typeof e=="string"?e:void 0),xf(this._theme)}render(){return c`
            <div class="ms-settings rl-column">
                ${Ft({title:"Settings",keepTitle:!0,actions:c`<button class="ms-icon-btn ms-settings-close" aria-label="Close settings" @click=${this._handleClose}>${oe}</button>`})}
                <div class="rl-column rl-gap-xl rl-padding-x-m rl-padding-y-xl rl-height-fill rl-scroll">
                    ${this._renderSection("about","About",this._renderAbout(),this._newBuild.value)}
                    ${this._renderDropbox()}
                    ${this._renderSection("appearance","Appearance",this._renderAppearance())}
                </div>
            </div>
        `}_renderSection(t,e,r,s=!1){return this._renderHeading(t,e,c`<div class=${P({...b_,"ms-card":!s,"ms-notice":s})}>${r}</div>`)}_renderHeading(t,e,r){return c`
            <section class="rl-column rl-gap-m" aria-labelledby="ms-settings-${t}">
                <h2 id="ms-settings-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e}</h2>
                ${r}
            </section>
        `}_renderAbout(){return c`
            <div class="rl-row rl-justify-between rl-gap-m">
                <div class="rl-column rl-gap-xs">
                    <strong>${Rf(location.hostname)}</strong>
                    <span class="rl-text-m ms-text-muted">${v_} · ${rh.commit}</span>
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
        `}_renderDropbox(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return this._renderHeading("dropbox","Dropbox",Vp({id:"ms-settings-dropbox-box",connected:e?c`
                    <div class="rl-column rl-gap-xs">
                        <span>${t.displayName}</span>
                        <span class="rl-text-m ms-text-muted">${t.email}</span>
                    </div>
                    <p class="rl-text-m" role="status">${m_(this._sync.value,Date.now())}</p>
                    <div class="rl-row rl-gap-m">
                        <wa-button size="s" ?loading=${this._scan.value.status==="scanning"} @click=${this._handleRefresh}>Refresh library</wa-button>
                        <wa-button size="s" variant="danger" appearance="outlined" @click=${this._handleDisconnect}>Disconnect</wa-button>
                    </div>
                `:void 0}))}_renderAppearance(){return c`
            <wa-radio-group label="Theme" name="theme" orientation="horizontal" .value=${this._theme} @change=${this._handleThemeChange}>
                ${__.map(t=>c`
                    <wa-radio appearance="button" value=${t.value}>${t.label}</wa-radio>
                `)}
            </wa-radio-group>
            <p class="rl-text-m ms-text-muted">System follows your device’s light or dark setting.</p>
        `}};gf([D()],ca.prototype,"_theme",2);ca=gf([T("ms-settings-page")],ca);var x_=Object.defineProperty,C_=Object.getOwnPropertyDescriptor,_n=(t,e,r,s)=>{for(var i=s>1?void 0:s?C_(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&x_(e,r,i),i};let us=class extends z{constructor(){super(...arguments),this.route={page:"youtube"},this.compact=!1,this._videos=new x(this,Er)}updated(t){if(!t.has("route"))return;const e=cl(this.route);e!==void 0&&this._reveal(e)}async _reveal(t){await this.querySelector("ms-item-list")?.updateComplete,dl(this._body,this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`))}render(){const t=this._videos.value;return c`
            <div class="ms-youtube rl-column">
                ${Ft({title:"YouTube"})}
                <div class="ms-youtube-body ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.length>0?c`
                            <section class="rl-column rl-gap-xs" aria-labelledby="ms-youtube-added">
                                <h2 id="ms-youtube-added" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                                    Your videos · ${t.length.toLocaleString()}
                                </h2>
                                <ms-item-list .items=${t.map(e=>({ref:e.ref}))} ?compact=${this.compact}></ms-item-list>
                            </section>
                        `:Ue("No YouTube videos",{label:"+ Add video",section:"youtube"})}
                </div>
            </div>
        `}};_n([f({attribute:!1})],us.prototype,"route",2);_n([f({type:Boolean})],us.prototype,"compact",2);_n([B(".ms-youtube-body")],us.prototype,"_body",2);us=_n([T("ms-youtube-source")],us);var $_=Object.defineProperty,k_=Object.getOwnPropertyDescriptor,fl=(t,e,r,s)=>{for(var i=s>1?void 0:s?k_(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(s?o(e,r,i):o(i))||i);return s&&i&&$_(e,r,i),i};function Rd(){return c`
        <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
            <wa-spinner class="ms-page-spinner"></wa-spinner>
        </div>
    `}function S_(){const[t]=performance.getEntriesByType("navigation");return t===void 0||t.type==="navigate"}let Ti=class extends z{constructor(){super(...arguments),this._route={page:"library"},this._libraryHref=Yr("library"),this._restored=new x(this,Xw),this._status=new x(this,Bt),this._currentTrackId=new x(this,Ua),this._compact=new gr(this,bs),this._searchOpen=new x(this,vp),this._boxShown=new x(this,Yw),this._boxCorner=new x(this,qw),this._target=this._route,this._opened=!1,this._started=!1,this._bars=new Map,this._handleRouteChange=()=>{if(!this._opened)return;s4();const t=Ui(),e=this._started?void 0:g0(t,{fresh:S_(),picksUp:Ih(w.getState())});if(e){j(e,{replace:!0});return}const r=_0();if(t==="/"){j(hr,{replace:!0});return}const s=(t===this._under?.path&&r===void 0?this._under.route:xa(t))??{page:"not-found"},i=w0(s,r);i.page==="library"&&(this._libraryHref=t),i.page!=="settings"&&(this._under={path:t,route:i});const n=this._started?this._transitionFor(this._target,i):void 0;this._started=!0,this._target=i,n?Jy(n,()=>this._showTarget()):this._route=i},this._handlePageShow=t=>{t.persisted&&this._route.page!=="auth-callback"&&w.dispatch(nr())}}connectedCallback(){super.connectedCallback(),window.addEventListener("popstate",this._handleRouteChange),window.addEventListener("pageshow",this._handlePageShow)}_open(){this._opened=!0,this._handleRouteChange(),this._route.page!=="auth-callback"&&w.dispatch(nr())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("popstate",this._handleRouteChange),window.removeEventListener("pageshow",this._handlePageShow),this._barSize?.disconnect(),this._bars.clear()}_transitionFor(t,e){if(this._status.value!=="connected"||t.page==="settings"||e.page==="settings")return;const r=f0(t,e);return r||(m0(t,e)&&this._currentTrackId.value!==void 0?"player":void 0)}async _showTarget(){this._route=this._target,await this.updateComplete,await zp(this)}willUpdate(){!this._opened&&this._restored.value&&this._open(),this.dataset.layout=this._compact.matches?"compact":"regular",this._boxFloats()?this.dataset.box=this._boxCorner.value:delete this.dataset.box}_boxFloats(){if(!this._boxShown.value||this._route.page==="auth-callback")return!1;const t=this._route.page==="settings";return(t?this._under?.route:this._route)?.page!=="player"||t||this._searchOpen.value}updated(){const t=new Map,e=this.querySelector("ms-top-bar");if(e&&t.set(e,"--ms-top-bar-height"),!(t.size===this._bars.size&&[...t.keys()].every(r=>this._bars.has(r)))){this._bars=t,this._barSize??=new ResizeObserver(r=>{for(const{target:s}of r){const i=this._bars.get(s);i&&this.style.setProperty(i,`${s.offsetHeight}px`)}}),this._barSize.disconnect();for(const r of t.keys())this._barSize.observe(r)}}render(){if(!this._opened)return c`<main class="ms-shell ms-main">${Rd()}</main>`;if(this._route.page==="auth-callback")return c`
                <main class="ms-shell ms-main">
                    <ms-auth-callback></ms-auth-callback>
                </main>
            `;const t=this._compact.matches,{page:e}=this._route,r=e==="settings",s=this._searchOpen.value,i=r?this._under?.route:this._route,n=t&&(r||s),o=c`
            <ms-tab-bar
                .active=${r||e==="not-found"?void 0:e}
                .libraryHref=${this._libraryHref}
                ?compact=${t}
                ?inert=${n}
            ></ms-tab-bar>
        `;return c`
            <ms-sheets></ms-sheets>
            <div class=${P({"ms-shell":!0,"rl-nowrap":!0,"rl-align-stretch":!0,"rl-column":t,"rl-row":!t})}>
                ${t?k:o}
                <div class="ms-content rl-column rl-width-fill rl-height-fill">
                    <ms-top-bar ?compact=${t} ?inert=${r}></ms-top-bar>
                    <div class="ms-stage rl-height-fill">
                        <main class="ms-main" ?inert=${r||s}>
                            <div class="ms-page">${E(i,a=>this._renderPage(a))}</div>
                        </main>
                        ${E(s,()=>c`<ms-search-overlay ?compact=${t}></ms-search-overlay>`)}
                        ${E(this._boxFloats(),()=>c`<ms-player-box></ms-player-box>`)}
                    </div>
                    ${E(r,()=>c`
                        <div class="ms-settings-overlay"><div class="ms-page"><ms-settings-page></ms-settings-page></div></div>
                    `)}
                </div>
                ${t?o:k}
            </div>
        `}_renderPage(t){if(this._status.value==="restoring")return Rd();switch(t.page){case"library":return c`<ms-library-page .route=${t}></ms-library-page>`;case"radio":return c`<ms-radio-source .route=${t} ?compact=${this._compact.matches}></ms-radio-source>`;case"youtube":return c`<ms-youtube-source .route=${t} ?compact=${this._compact.matches}></ms-youtube-source>`;case"playlists":return c`<ms-playlists-page .route=${t}></ms-playlists-page>`;case"player":return c`<ms-player-page></ms-player-page>`;case"add":return t.add.view==="home"?c`<ms-add-page .view=${t.add}></ms-add-page>`:c`<ms-station-directory .view=${t.add} ?compact=${this._compact.matches}></ms-station-directory>`;case"not-found":return c`
                    <div class="rl-column rl-height-fill">
                        ${Ft({title:"Not found",back:{label:"Library",path:hr}})}
                        ${Ue("Nothing is at this address")}
                    </div>
                `;case"settings":case"auth-callback":return k}}};fl([D()],Ti.prototype,"_route",2);fl([D()],Ti.prototype,"_libraryHref",2);Ti=fl([T("ms-app")],Ti);Cf();$f();o0();L_();async function L_(){const t=await Iy();yy(t.plays),J3(t.volume),Q3(t.boxCorner),dy(t.stations),my(t.playlists),Cy(t.videos),j3(),u3(),N1(),Yy(t.sync,t.volume),ay(t.resumePoint),w.dispatch(Kw())}export{oh as _};
