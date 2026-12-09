import{D as lp,s as cp}from"./analytics-0uaRZ4dv.js";/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gc=()=>({checkValidity(t){const e=t.input,r={message:"",isValid:!0,invalidKeys:[]};if(!e)return r;let i=!0;if("checkValidity"in e&&(i=e.checkValidity()),i)return r;if(r.isValid=!1,"validationMessage"in e&&(r.message=e.validationMessage),!("validity"in e))return r.invalidKeys.push("customError"),r;for(const s in e.validity){if(s==="valid")continue;const n=s;e.validity[n]&&r.invalidKeys.push(n)}return r}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jc=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dp=Object.defineProperty,up=Object.getOwnPropertyDescriptor,Zc=t=>{throw TypeError(t)},f=(t,e,r,i)=>{for(var s=i>1?void 0:i?up(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&dp(e,r,s),s},Qc=(t,e,r)=>e.has(t)||Zc("Cannot "+r),hp=(t,e,r)=>(Qc(t,e,"read from private field"),e.get(t)),pp=(t,e,r)=>e.has(t)?Zc("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,r),fp=(t,e,r,i)=>(Qc(t,e,"write to private field"),e.set(t,r),r);/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ei=globalThis,Io=Ei.ShadowRoot&&(Ei.ShadyCSS===void 0||Ei.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Fo=Symbol(),ja=new WeakMap;let td=class{constructor(e,r,i){if(this._$cssResult$=!0,i!==Fo)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=r}get styleSheet(){let e=this.o;const r=this.t;if(Io&&e===void 0){const i=r!==void 0&&r.length===1;i&&(e=ja.get(r)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&ja.set(r,e))}return e}toString(){return this.cssText}};const mp=t=>new td(typeof t=="string"?t:t+"",void 0,Fo),ft=(t,...e)=>{const r=t.length===1?t[0]:e.reduce((i,s,n)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[n+1],t[0]);return new td(r,t,Fo)},gp=(t,e)=>{if(Io)t.adoptedStyleSheets=e.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(const r of e){const i=document.createElement("style"),s=Ei.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=r.cssText,t.appendChild(i)}},Ua=Io?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let r="";for(const i of e.cssRules)r+=i.cssText;return mp(r)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:vp,defineProperty:wp,getOwnPropertyDescriptor:yp,getOwnPropertyNames:bp,getOwnPropertySymbols:_p,getPrototypeOf:xp}=Object,Cs=globalThis,Ha=Cs.trustedTypes,Cp=Ha?Ha.emptyScript:"",$p=Cs.reactiveElementPolyfillSupport,Br=(t,e)=>t,ji={toAttribute(t,e){switch(e){case Boolean:t=t?Cp:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let r=t;switch(e){case Boolean:r=t!==null;break;case Number:r=t===null?null:Number(t);break;case Object:case Array:try{r=JSON.parse(t)}catch{r=null}}return r}},Do=(t,e)=>!vp(t,e),qa={attribute:!0,type:String,converter:ji,reflect:!1,useDefault:!1,hasChanged:Do};Symbol.metadata??=Symbol("metadata"),Cs.litPropertyMetadata??=new WeakMap;let Je=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,r=qa){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(e,r),!r.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(e,i,r);s!==void 0&&wp(this.prototype,e,s)}}static getPropertyDescriptor(e,r,i){const{get:s,set:n}=yp(this.prototype,e)??{get(){return this[r]},set(o){this[r]=o}};return{get:s,set(o){const a=s?.call(this);n?.call(this,o),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??qa}static _$Ei(){if(this.hasOwnProperty(Br("elementProperties")))return;const e=xp(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Br("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Br("properties"))){const r=this.properties,i=[...bp(r),..._p(r)];for(const s of i)this.createProperty(s,r[s])}const e=this[Symbol.metadata];if(e!==null){const r=litPropertyMetadata.get(e);if(r!==void 0)for(const[i,s]of r)this.elementProperties.set(i,s)}this._$Eh=new Map;for(const[r,i]of this.elementProperties){const s=this._$Eu(r,i);s!==void 0&&this._$Eh.set(s,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const r=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const s of i)r.unshift(Ua(s))}else e!==void 0&&r.push(Ua(e));return r}static _$Eu(e,r){const i=r.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,r=this.constructor.elementProperties;for(const i of r.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return gp(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,r,i){this._$AK(e,i)}_$ET(e,r){const i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){const n=(i.converter?.toAttribute!==void 0?i.converter:ji).toAttribute(r,i.type);this._$Em=e,n==null?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(e,r){const i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){const n=i.getPropertyOptions(s),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:ji;this._$Em=s;const a=o.fromAttribute(r,n.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(e,r,i,s=!1,n){if(e!==void 0){const o=this.constructor;if(s===!1&&(n=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??Do)(n,r)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,r,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,r,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??r??this[e]),n!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(r=void 0),this._$AL.set(e,r)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[s,n]of i){const{wrapped:o}=n,a=this[s];o!==!0||this._$AL.has(s)||a===void 0||this.C(s,void 0,n,a)}}let e=!1;const r=this._$AL;try{e=this.shouldUpdate(r),e?(this.willUpdate(r),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(r)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(r)}willUpdate(e){}_$AE(e){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(e){}firstUpdated(e){}};Je.elementStyles=[],Je.shadowRootOptions={mode:"open"},Je[Br("elementProperties")]=new Map,Je[Br("finalized")]=new Map,$p?.({ReactiveElement:Je}),(Cs.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Bo=globalThis,Ka=t=>t,Ui=Bo.trustedTypes,Ya=Ui?Ui.createPolicy("lit-html",{createHTML:t=>t}):void 0,ed="$lit$",ee=`lit$${Math.random().toFixed(9).slice(2)}$`,rd="?"+ee,kp=`<${rd}>`,Oe=document,jr=()=>Oe.createComment(""),Ur=t=>t===null||typeof t!="object"&&typeof t!="function",No=Array.isArray,Sp=t=>No(t)||typeof t?.[Symbol.iterator]=="function",an=`[ 	
\f\r]`,Or=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Wa=/-->/g,Xa=/>/g,_e=RegExp(`>|${an}(?:([^\\s"'>=/]+)(${an}*=${an}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ga=/'/g,Ja=/"/g,id=/^(?:script|style|textarea|title)$/i,Lp=t=>(e,...r)=>({_$litType$:t,strings:e,values:r}),c=Lp(1),dt=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),Za=new WeakMap,Se=Oe.createTreeWalker(Oe,129);function sd(t,e){if(!No(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ya!==void 0?Ya.createHTML(e):e}const Ap=(t,e)=>{const r=t.length-1,i=[];let s,n=e===2?"<svg>":e===3?"<math>":"",o=Or;for(let a=0;a<r;a++){const l=t[a];let d,u,p=-1,v=0;for(;v<l.length&&(o.lastIndex=v,u=o.exec(l),u!==null);)v=o.lastIndex,o===Or?u[1]==="!--"?o=Wa:u[1]!==void 0?o=Xa:u[2]!==void 0?(id.test(u[2])&&(s=RegExp("</"+u[2],"g")),o=_e):u[3]!==void 0&&(o=_e):o===_e?u[0]===">"?(o=s??Or,p=-1):u[1]===void 0?p=-2:(p=o.lastIndex-u[2].length,d=u[1],o=u[3]===void 0?_e:u[3]==='"'?Ja:Ga):o===Ja||o===Ga?o=_e:o===Wa||o===Xa?o=Or:(o=_e,s=void 0);const m=o===_e&&t[a+1].startsWith("/>")?" ":"";n+=o===Or?l+kp:p>=0?(i.push(d),l.slice(0,p)+ed+l.slice(p)+ee+m):l+ee+(p===-2?a:m)}return[sd(t,n+(t[r]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class Hr{constructor({strings:e,_$litType$:r},i){let s;this.parts=[];let n=0,o=0;const a=e.length-1,l=this.parts,[d,u]=Ap(e,r);if(this.el=Hr.createElement(d,i),Se.currentNode=this.el.content,r===2||r===3){const p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=Se.nextNode())!==null&&l.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(const p of s.getAttributeNames())if(p.endsWith(ed)){const v=u[o++],m=s.getAttribute(p).split(ee),g=/([.?@])?(.*)/.exec(v);l.push({type:1,index:n,name:g[2],strings:m,ctor:g[1]==="."?Tp:g[1]==="?"?Rp:g[1]==="@"?Pp:$s}),s.removeAttribute(p)}else p.startsWith(ee)&&(l.push({type:6,index:n}),s.removeAttribute(p));if(id.test(s.tagName)){const p=s.textContent.split(ee),v=p.length-1;if(v>0){s.textContent=Ui?Ui.emptyScript:"";for(let m=0;m<v;m++)s.append(p[m],jr()),Se.nextNode(),l.push({type:2,index:++n});s.append(p[v],jr())}}}else if(s.nodeType===8)if(s.data===rd)l.push({type:2,index:n});else{let p=-1;for(;(p=s.data.indexOf(ee,p+1))!==-1;)l.push({type:7,index:n}),p+=ee.length-1}n++}}static createElement(e,r){const i=Oe.createElement("template");return i.innerHTML=e,i}}function cr(t,e,r=t,i){if(e===dt)return e;let s=i!==void 0?r._$Co?.[i]:r._$Cl;const n=Ur(e)?void 0:e._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(t),s._$AT(t,r,i)),i!==void 0?(r._$Co??=[])[i]=s:r._$Cl=s),s!==void 0&&(e=cr(t,s._$AS(t,e.values),s,i)),e}class Ep{constructor(e,r){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:r},parts:i}=this._$AD,s=(e?.creationScope??Oe).importNode(r,!0);Se.currentNode=s;let n=Se.nextNode(),o=0,a=0,l=i[0];for(;l!==void 0;){if(o===l.index){let d;l.type===2?d=new wr(n,n.nextSibling,this,e):l.type===1?d=new l.ctor(n,l.name,l.strings,this,e):l.type===6&&(d=new Mp(n,this,e)),this._$AV.push(d),l=i[++a]}o!==l?.index&&(n=Se.nextNode(),o++)}return Se.currentNode=Oe,s}p(e){let r=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,r),r+=i.strings.length-2):i._$AI(e[r])),r++}}class wr{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,r,i,s){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=e,this._$AB=r,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const r=this._$AM;return r!==void 0&&e?.nodeType===11&&(e=r.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,r=this){e=cr(this,e,r),Ur(e)?e===$||e==null||e===""?(this._$AH!==$&&this._$AR(),this._$AH=$):e!==this._$AH&&e!==dt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Sp(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==$&&Ur(this._$AH)?this._$AA.nextSibling.data=e:this.T(Oe.createTextNode(e)),this._$AH=e}$(e){const{values:r,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=Hr.createElement(sd(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(r);else{const n=new Ep(s,this),o=n.u(this.options);n.p(r),this.T(o),this._$AH=n}}_$AC(e){let r=Za.get(e.strings);return r===void 0&&Za.set(e.strings,r=new Hr(e)),r}k(e){No(this._$AH)||(this._$AH=[],this._$AR());const r=this._$AH;let i,s=0;for(const n of e)s===r.length?r.push(i=new wr(this.O(jr()),this.O(jr()),this,this.options)):i=r[s],i._$AI(n),s++;s<r.length&&(this._$AR(i&&i._$AB.nextSibling,s),r.length=s)}_$AR(e=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);e!==this._$AB;){const i=Ka(e).nextSibling;Ka(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class $s{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,r,i,s,n){this.type=1,this._$AH=$,this._$AN=void 0,this.element=e,this.name=r,this._$AM=s,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=$}_$AI(e,r=this,i,s){const n=this.strings;let o=!1;if(n===void 0)e=cr(this,e,r,0),o=!Ur(e)||e!==this._$AH&&e!==dt,o&&(this._$AH=e);else{const a=e;let l,d;for(e=n[0],l=0;l<n.length-1;l++)d=cr(this,a[i+l],r,l),d===dt&&(d=this._$AH[l]),o||=!Ur(d)||d!==this._$AH[l],d===$?e=$:e!==$&&(e+=(d??"")+n[l+1]),this._$AH[l]=d}o&&!s&&this.j(e)}j(e){e===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Tp extends $s{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===$?void 0:e}}class Rp extends $s{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==$)}}class Pp extends $s{constructor(e,r,i,s,n){super(e,r,i,s,n),this.type=5}_$AI(e,r=this){if((e=cr(this,e,r,0)??$)===dt)return;const i=this._$AH,s=e===$&&i!==$||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==$&&(i===$||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class Mp{constructor(e,r,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=r,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){cr(this,e)}}const Op={I:wr},zp=Bo.litHtmlPolyfillSupport;zp?.(Hr,wr),(Bo.litHtmlVersions??=[]).push("3.3.2");const Ip=(t,e,r)=>{const i=r?.renderBefore??e;let s=i._$litPart$;if(s===void 0){const n=r?.renderBefore??null;i._$litPart$=s=new wr(e.insertBefore(jr(),n),n,void 0,r??{})}return s._$AI(t),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Vo=globalThis;let er=class extends Je{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ip(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return dt}};er._$litElement$=!0,er.finalized=!0,Vo.litElementHydrateSupport?.({LitElement:er});const Fp=Vo.litElementPolyfillSupport;Fp?.({LitElement:er});(Vo.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const E=t=>(e,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Dp={attribute:!0,type:String,converter:ji,reflect:!1,hasChanged:Do},Bp=(t=Dp,e,r)=>{const{kind:i,metadata:s}=r;let n=globalThis.litPropertyMetadata.get(s);if(n===void 0&&globalThis.litPropertyMetadata.set(s,n=new Map),i==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(r.name,t),i==="accessor"){const{name:o}=r;return{set(a){const l=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,l,t,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,t,a),a}}}if(i==="setter"){const{name:o}=r;return function(a){const l=this[o];e.call(this,a),this.requestUpdate(o,l,t,!0,a)}}throw Error("Unsupported decorator location: "+i)};function h(t){return(e,r)=>typeof r=="object"?Bp(t,e,r):((i,s,n)=>{const o=s.hasOwnProperty(n);return s.constructor.createProperty(n,i),o?Object.getOwnPropertyDescriptor(s,n):void 0})(t,e,r)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function D(t){return h({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Np=(t,e,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,r),r);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function N(t,e){return(r,i,s)=>{const n=o=>o.renderRoot?.querySelector(t)??null;return Np(r,i,{get(){return n(this)}})}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vp=ft`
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
`,jp=/;\s+$/;function Up(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function Qa(t){const{property:e,value:r,element:i}=t;if(r){let s=i.getAttribute("style")||"";s&&(s.match(jp)||(s+=";"),s+=" ");const n=`${e}: ${r}`;return s.includes(n)?void 0:`${s}${n};`}return null}var Ti,me=class extends er{constructor(){super(),pp(this,Ti,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,r)=>{if(this.internals?.states)try{r?this.internals.states.add(e):this.internals.states.delete(e)}catch(i){if(String(i).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw i}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,r]of t.elementProperties)r.default==="inherit"&&r.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${r.initial}`,!0)}static get styles(){const t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Vp,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,r){hp(this,Ti)||(this.constructor.elementProperties.forEach((i,s)=>{i.reflect&&this[s]!=null&&this.initialReflectedProperties.set(s,this[s])}),fp(this,Ti,!0)),super.attributeChangedCallback(t,e,r)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,r)=>{t.has(r)&&this[r]==null&&(this[r]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){const r=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});r.error=e,this.dispatchEvent(r)}throw e}}setStyle(t,e){if(!this.style){const r=Qa({property:Up(t),value:e,element:this});r&&this.setAttribute("style",r);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){const r=Qa({property:t,value:e,element:this});r&&this.setAttribute("style",r);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};Ti=new WeakMap;f([h()],me.prototype,"dir",2);f([h()],me.prototype,"lang",2);f([h({type:Boolean,reflect:!0,attribute:"did-ssr"})],me.prototype,"didSSR",2);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hp=()=>({observedAttributes:["custom-error"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),st=class extends me{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Jc))},this.handleInteraction=t=>{const e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[Hp()]}static get observedAttributes(){const t=new Set(super.observedAttributes||[]);for(const e of this.validators)if(e.observedAttributes)for(const r of e.observedAttributes)t.add(r);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){const e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){const e=new FormData;for(const r of t)e.append(this.name,r);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){const e=t[0],r=t[1];let i=t[2];i||(i=this.validationTarget),this.internals.setValidity(e,r,i||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){const t=!!this.required,e=this.internals.validity.valid,r=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&r),this.customStates.set("user-valid",e&&r)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){const[e,r]=t;this.internals.setFormValue(e,r)}get allValidators(){const t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}const t=this.allValidators;if(!t?.length)return;const e={customError:!!this.customError},r=this.validationTarget||this.input||void 0;let i="";for(const s of t){const{isValid:n,message:o,invalidKeys:a}=s.checkValidity(this);n||(i||(i=o),a?.length>=0&&a.forEach(l=>e[l]=!0))}i||(i=this.validationMessage),this.setValidity(e,i,r)}};st.formAssociated=!0;f([h({reflect:!0})],st.prototype,"name",2);f([h({type:Boolean})],st.prototype,"disabled",2);f([h({state:!0,attribute:!1})],st.prototype,"valueHasChanged",2);f([h({state:!0,attribute:!1})],st.prototype,"hasInteracted",2);f([h({attribute:"custom-error",reflect:!0})],st.prototype,"customError",2);f([h({attribute:!1,state:!0,type:Object})],st.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tl={small:"s",medium:"m",large:"l"},el=new Set;function si(t,e){e in tl&&!el.has(`${t}:${e}`)&&(el.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${tl[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ks=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=r=>{const i=r.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){const t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){const t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ni=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qp=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kp=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function nt(t,e){const r={waitUntilFirstUpdate:!1,...e};return(i,s)=>{const{update:n}=i,o=Array.isArray(t)?t:[t];i.update=function(a){o.forEach(l=>{const d=l;if(a.has(d)){const u=a.get(d),p=this[d];u!==p&&(!r.waitUntilFirstUpdate||this.hasUpdated)&&this[s](u,p)}}),n.call(this,a)}}}const Vn=new Set,Qe=new Map;let zt,jo="ltr",Uo="en";const nd=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(nd){const t=new MutationObserver(ad);jo=document.documentElement.dir||"ltr",Uo=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function od(...t){t.map(e=>{const r=e.$code.toLowerCase();Qe.has(r)?Qe.set(r,Object.assign(Object.assign({},Qe.get(r)),e)):Qe.set(r,e),zt||(zt=e)}),ad()}function ad(){nd&&(jo=document.documentElement.dir||"ltr",Uo=document.documentElement.lang||navigator.language),[...Vn.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}let Yp=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Vn.add(this.host)}hostDisconnected(){Vn.delete(this.host)}dir(){return`${this.host.dir||jo}`.toLowerCase()}lang(){const e=`${this.host.lang||Uo}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return zt?zt.$code.toLowerCase():"en"}}getTranslationData(e){var r,i;let s;try{s=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const n=s.language.toLowerCase(),o=(i=(r=s.region)===null||r===void 0?void 0:r.toLowerCase())!==null&&i!==void 0?i:"",a=Qe.get(`${n}-${o}`),l=Qe.get(n);return{locale:s,language:n,region:o,primary:a,secondary:l}}exists(e,r){var i;const{primary:s,secondary:n}=this.getTranslationData((i=r.lang)!==null&&i!==void 0?i:this.lang());return r=Object.assign({includeFallback:!1},r),!!(s&&s[e]||n&&n[e]||r.includeFallback&&zt&&zt[e])}term(e,...r){const{primary:i,secondary:s}=this.getTranslationData(this.lang());let n;if(i&&i[e])n=i[e];else if(s&&s[e])n=s[e];else if(zt&&zt[e])n=zt[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof n=="function"?n(...r):n}date(e,r){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),r).format(e)}number(e,r){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),r).format(e)}relativeTime(e,r,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(e,r)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ld={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,r)=>`${t} moved to position ${e} of ${r}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,r)=>`${t}, ${e} of ${r}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,r)=>`${t}–${e} of ${r}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};od(ld);var Wp=ld;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oi=class extends Yp{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};od(Wp);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const It={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},Ss=t=>(...e)=>({_$litDirective$:t,values:e});let Ls=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,r,i){this._$Ct=e,this._$AM=r,this._$Ci=i}_$AS(e,r){return this.update(e,r)}update(e,r){return this.render(...r)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const P=Ss(class extends Ls{constructor(t){if(super(t),t.type!==It.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}const r=t.element.classList;for(const i of this.st)i in e||(r.remove(i),this.st.delete(i));for(const i in e){const s=!!e[i];s===this.st.has(i)||this.nt?.has(i)||(s?(r.add(i),this.st.add(i)):(r.remove(i),this.st.delete(i)))}return dt}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const H=t=>t??$;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const cd=Symbol.for(""),Xp=t=>{if(t?.r===cd)return t?._$litStatic$},rl=(t,...e)=>({_$litStatic$:e.reduce((r,i,s)=>r+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+t[s+1],t[0]),r:cd}),il=new Map,Gp=t=>(e,...r)=>{const i=r.length;let s,n;const o=[],a=[];let l,d=0,u=!1;for(;d<i;){for(l=e[d];d<i&&(n=r[d],(s=Xp(n))!==void 0);)l+=s+e[++d],u=!0;d!==i&&a.push(n),o.push(l),d++}if(d===i&&o.push(e[i]),u){const p=o.join("$$lit$$");(e=il.get(p))===void 0&&(o.raw=o,il.set(p,e=o)),r=a}return t(e,...r)},ln=Gp(c);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var F=class extends st{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new ks(this,"[default]","start","end"),this.localize=new oi(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Gc()]}handleSizeChange(){si(this.localName,this.size)}constructLightDOMButton(){const t=document.createElement("button");for(const e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let r=!1;const i=()=>{if(r||(r=!0,window.removeEventListener("click",s),t.defaultPrevented))return;const n=this.constructLightDOMButton();this.parentElement?.append(n),n.click(),n.remove()},s=n=>{n===t&&i()};window.addEventListener("click",s),setTimeout(i)}handleInvalid(){this.dispatchEvent(new Jc)}handleLabelSlotChange(){const t=this.labelSlot.assignedNodes({flatten:!0});let e=!1,r=!1,i=!1,s=!1;[...t].forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE){const o=n;o.localName==="wa-icon"?(r=!0,e||(e=o.label!==void 0)):s=!0}else n.nodeType===Node.TEXT_NODE&&(n.textContent?.trim()||"").length>0&&(i=!0)}),this.isIconButton=r&&!i&&!s,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=this.isLink(),e=t?rl`a`:rl`button`;return ln`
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
        ${this.withCaret?ln`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?ln`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};F.shadowRootOptions={...st.shadowRootOptions,delegatesFocus:!0};F.css=[qp,Kp,ni];f([N(".button")],F.prototype,"button",2);f([N("slot:not([name])")],F.prototype,"labelSlot",2);f([D()],F.prototype,"invalid",2);f([D()],F.prototype,"isIconButton",2);f([h()],F.prototype,"title",2);f([h({reflect:!0})],F.prototype,"variant",2);f([h({reflect:!0})],F.prototype,"appearance",2);f([h({reflect:!0})],F.prototype,"size",2);f([nt("size")],F.prototype,"handleSizeChange",1);f([h({attribute:"with-caret",type:Boolean,reflect:!0})],F.prototype,"withCaret",2);f([h({attribute:"with-start",type:Boolean})],F.prototype,"withStart",2);f([h({attribute:"with-end",type:Boolean})],F.prototype,"withEnd",2);f([h({type:Boolean})],F.prototype,"disabled",2);f([h({type:Boolean,reflect:!0})],F.prototype,"loading",2);f([h({type:Boolean,reflect:!0})],F.prototype,"pill",2);f([h()],F.prototype,"type",2);f([h({reflect:!0})],F.prototype,"name",2);f([h({reflect:!0})],F.prototype,"value",2);f([h({reflect:!0})],F.prototype,"href",2);f([h()],F.prototype,"target",2);f([h()],F.prototype,"rel",2);f([h()],F.prototype,"download",2);f([h({attribute:"formaction"})],F.prototype,"formAction",2);f([h({attribute:"formenctype"})],F.prototype,"formEnctype",2);f([h({attribute:"formmethod"})],F.prototype,"formMethod",2);f([h({attribute:"formnovalidate",type:Boolean})],F.prototype,"formNoValidate",2);f([h({attribute:"formtarget"})],F.prototype,"formTarget",2);f([nt("disabled",{waitUntilFirstUpdate:!0})],F.prototype,"handleDisabledChange",1);f([nt("href")],F.prototype,"handleHrefChange",1);f([nt("loading",{waitUntilFirstUpdate:!0})],F.prototype,"handleLoadingChange",1);F=f([E("wa-button")],F);F.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jp=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jn=class extends me{constructor(){super(...arguments),this.localize=new oi(this)}render(){return c`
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
    `}};jn.css=Jp;jn=f([E("wa-spinner")],jn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zp=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qp=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tf=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cn="",dn="";function Hi(){return cn||(cn=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),cn}function dd(){return dn||(dn=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),dn}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ef="",Un="";function rf(){return ef.replace(/\/$/,"")}function sf(t){Un=t}function nf(){if(!Un){const t=document.querySelector("[data-fa-kit-code]");t&&sf(t.getAttribute("data-fa-kit-code")||"")}return Un}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sl="7.3.0";function ud(t,e,r){let i="solid";return e==="chisel"&&(i="chisel-regular"),e==="etch"&&(i="etch-solid"),e==="graphite"&&(i="graphite-thin"),e==="jelly"&&(i="jelly-regular",r==="duo-regular"&&(i="jelly-duo-regular"),r==="fill-regular"&&(i="jelly-fill-regular")),e==="jelly-duo"&&(i="jelly-duo-regular"),e==="jelly-fill"&&(i="jelly-fill-regular"),e==="notdog"&&(r==="solid"&&(i="notdog-solid"),r==="duo-solid"&&(i="notdog-duo-solid")),e==="notdog-duo"&&(i="notdog-duo-solid"),e==="slab"&&((r==="solid"||r==="regular")&&(i="slab-regular"),r==="press-regular"&&(i="slab-press-regular")),e==="slab-press"&&(i="slab-press-regular"),e==="slab-duo"&&(i="slab-duo-regular"),e==="slab-press-duo"&&(i="slab-press-duo-regular"),e==="thumbprint"&&(i="thumbprint-light"),e==="utility"&&(i="utility-semibold"),e==="utility-duo"&&(i="utility-duo-semibold"),e==="utility-fill"&&(i="utility-fill-semibold"),e==="whiteboard"&&(i="whiteboard-semibold"),e==="mosaic"&&(i="mosaic-solid"),e==="pixel"&&(i="pixel-regular"),e==="vellum"&&(i="vellum-solid"),e==="classic"&&(r==="thin"&&(i="thin"),r==="light"&&(i="light"),r==="regular"&&(i="regular"),r==="solid"&&(i="solid")),e==="duotone"&&(r==="thin"&&(i="duotone-thin"),r==="light"&&(i="duotone-light"),r==="regular"&&(i="duotone-regular"),r==="solid"&&(i="duotone")),e==="sharp"&&(r==="thin"&&(i="sharp-thin"),r==="light"&&(i="sharp-light"),r==="regular"&&(i="sharp-regular"),r==="solid"&&(i="sharp-solid")),e==="sharp-duotone"&&(r==="thin"&&(i="sharp-duotone-thin"),r==="light"&&(i="sharp-duotone-light"),r==="regular"&&(i="sharp-duotone-regular"),r==="solid"&&(i="sharp-duotone-solid")),e==="brands"&&(i="brands"),i}function of(t,e,r){const i=ud(t,e,r),s=rf();if(s)return`${s}/${i}/${t}.svg`;const n=nf();return n.length>0?`https://ka-p.fontawesome.com/releases/v${sl}/svgs/${i}/${t}.svg?token=${encodeURIComponent(n)}`:`https://ka-f.fontawesome.com/releases/v${sl}/svgs/${i}/${t}.svg`}var af={name:"default",resolver:(t,e,r)=>of(t,e||Hi(),r||dd()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){const r=e.family||Hi(),{variant:i}=e;if(r==="duotone"||r==="sharp-duotone"||r==="notdog-duo"||r==="notdog"&&i==="duo-solid"||r==="jelly-duo"||r==="jelly"&&i==="duo-regular"||r==="utility-duo"||r==="slab-duo"||r==="slab-press-duo"||r==="thumbprint"){const s=[...t.querySelectorAll("path")],n=s.find(a=>!a.hasAttribute("opacity")),o=s.find(a=>a.hasAttribute("opacity"));if(!n||!o)return;if(n.setAttribute("data-duotone-primary",""),o.setAttribute("data-duotone-secondary",""),e.swapOpacity&&n&&o){const a=o.getAttribute("opacity")||"0.4";n.style.setProperty("--path-opacity",a),o.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},lf=af;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cf={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function df(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var gi={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},nl=new Map,uf={name:"system",resolver:(t,e="classic",r="solid")=>{const i=a=>{const l=a?.[r]?.[t]??(gi[r]??gi.solid)[t]??gi.regular[t]??gi.regular["circle-question"];return l?df(l):""},s=ud(t,Hi(),dd()),n=cf[s];if(!n)return i();let o=nl.get(s);return o||(o=n().then(a=>a.default,()=>{}),nl.set(s,o)),o.then(i)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},hf=uf;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pf=[lf,hf],hd=new Set;function ff(t){hd.add(t)}function mf(t){hd.delete(t)}function un(t){return pf.find(e=>e.name===t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:gf}=Op,ol=t=>t,vf=(t,e)=>t?._$litType$!==void 0,wf=t=>t.strings===void 0,al=()=>document.createComment(""),zr=(t,e,r)=>{const i=t._$AA.parentNode,s=e===void 0?t._$AB:e._$AA;if(r===void 0){const n=i.insertBefore(al(),s),o=i.insertBefore(al(),s);r=new gf(n,o,t,t.options)}else{const n=r._$AB.nextSibling,o=r._$AM,a=o!==t;if(a){let l;r._$AQ?.(t),r._$AM=t,r._$AP!==void 0&&(l=t._$AU)!==o._$AU&&r._$AP(l)}if(n!==s||a){let l=r._$AA;for(;l!==n;){const d=ol(l).nextSibling;ol(i).insertBefore(l,s),l=d}}}return r},xe=(t,e,r=t)=>(t._$AI(e,r),t),yf={},pd=(t,e=yf)=>t._$AH=e,bf=t=>t._$AH,hn=t=>{t._$AR(),t._$AA.remove()};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ir=Symbol(),vi=Symbol(),pn,fn=new Map,J=class extends me{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let r;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=c`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;const i=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(i,this),this.svg}try{if(r=await fetch(t,{mode:"cors"}),!r.ok)return r.status===410?Ir:vi}catch{return vi}try{const i=document.createElement("div");i.innerHTML=await r.text();const s=i.firstElementChild;if(s?.tagName?.toLowerCase()!=="svg")return Ir;pn||(pn=new DOMParser);const o=pn.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):Ir}catch{return Ir}}}connectedCallback(){super.connectedCallback(),ff(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),mf(this)}async getIconSource(){const t=un(this.library),e=this.family||Hi();if(this.name&&t){const r=this.canvas==="auto"||this.autoWidth;let i;try{i=await t.resolver(this.name,e,this.variant,r)}catch{i=void 0}return{url:i,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){const{url:t,fromLibrary:e}=await this.getIconSource(),r=e?un(this.library):void 0;if(!t){this.svg=null;return}let i=fn.get(t);i||(i=this.resolveIcon(t,r),fn.set(t,i));const s=await i;s===vi&&fn.delete(t);const n=await this.getIconSource();if(t===n.url){if(vf(s)){this.svg=s;return}switch(s){case vi:case Ir:this.svg=null,this.dispatchEvent(new Zp);break;default:this.svg=s.cloneNode(!0),r?.mutator?.(this.svg,this),this.dispatchEvent(new Qp)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);const e=un(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);const r=this.shadowRoot?.querySelector("svg");r&&e?.mutator?.(r,this)}render(){return this.hasUpdated?this.svg:c`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};J.css=tf;f([D()],J.prototype,"svg",2);f([h({reflect:!0})],J.prototype,"name",2);f([h({reflect:!0})],J.prototype,"family",2);f([h({reflect:!0})],J.prototype,"variant",2);f([h({reflect:!0})],J.prototype,"canvas",2);f([h({attribute:"auto-width",type:Boolean,reflect:!0})],J.prototype,"autoWidth",2);f([h({attribute:"swap-opacity",type:Boolean,reflect:!0})],J.prototype,"swapOpacity",2);f([h()],J.prototype,"src",2);f([h()],J.prototype,"label",2);f([h({reflect:!0})],J.prototype,"library",2);f([h({type:Number,reflect:!0})],J.prototype,"rotate",2);f([h({type:String,reflect:!0})],J.prototype,"flip",2);f([h({type:String,reflect:!0})],J.prototype,"animation",2);f([nt("label")],J.prototype,"handleLabelChange",1);f([nt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],J.prototype,"setIcon",1);J=f([E("wa-icon")],J);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _f=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function fd(t,e){const r=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!r&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&kf(e)})}var xf=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Cf=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),$f=t=>{const e=t?.localName;if(!e||!!!xf.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;const i=t.type;return!!Cf.get(i)};function kf(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;const r=Array.from(e.elements),i=r.find(s=>s.type==="submit");if(i){if(i.matches(":disabled"))return;["input","button"].includes(i.localName)?e.requestSubmit(i):i.click();return}r.filter($f).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sf=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var As=ft`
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
 */const md=Ss(class extends Ls{constructor(t){if(super(t),t.type!==It.PROPERTY&&t.type!==It.ATTRIBUTE&&t.type!==It.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!wf(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===dt||e===$)return e;const r=t.element,i=t.name;if(t.type===It.PROPERTY){if(e===r[i])return dt}else if(t.type===It.BOOLEAN_ATTRIBUTE){if(!!e===r.hasAttribute(i))return dt}else if(t.type===It.ATTRIBUTE&&r.getAttribute(i)===e+"")return dt;return pd(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var O=class extends st{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new ks(this,"hint","label"),this.localize=new oi(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Gc()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}handleSizeChange(){si(this.localName,this.size)}handleChange(t){this.value=this.input.value,this.relayNativeEvent(t,{bubbles:!0,composed:!0})}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new _f),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(t){fd(t,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(t){if(super.updated(t),t.has("value")||t.has("defaultValue")||t.has("type")){const r=["number","date","time","datetime-local"];this.input&&r.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}t.size===1&&t.has("validity")||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,r="none"){this.input.setSelectionRange(t,e,r)}setRangeText(t,e,r,i="preserve"){const s=e??this.input.selectionStart,n=r??this.input.selectionEnd;this.input.setRangeText(t,s,n,i),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),r=this.label?!0:!!t,i=this.hint?!0:!!e,s=this.withClear&&!this.disabled&&!this.readonly,n=(!this.didSSR||this.hasUpdated)&&s&&(typeof this.value=="number"||this.value&&this.value.length>0);return c`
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
          .value=${md(this.value??"")}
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
        class=${P({"has-slotted":i})}
        aria-hidden=${i?"false":"true"}
        >${this.hint}</slot
      >
    `}};O.css=[ni,As,Sf];O.shadowRootOptions={...st.shadowRootOptions,delegatesFocus:!0};f([N("input")],O.prototype,"input",2);f([h()],O.prototype,"title",2);f([h({reflect:!0})],O.prototype,"type",2);f([D()],O.prototype,"value",1);f([h({attribute:"value",reflect:!0})],O.prototype,"defaultValue",2);f([h({reflect:!0})],O.prototype,"size",2);f([nt("size")],O.prototype,"handleSizeChange",1);f([h({reflect:!0})],O.prototype,"appearance",2);f([h({type:Boolean,reflect:!0})],O.prototype,"pill",2);f([h()],O.prototype,"label",2);f([h({attribute:"hint"})],O.prototype,"hint",2);f([h({attribute:"with-clear",type:Boolean})],O.prototype,"withClear",2);f([h()],O.prototype,"placeholder",2);f([h({type:Boolean,reflect:!0})],O.prototype,"readonly",2);f([h({attribute:"password-toggle",type:Boolean})],O.prototype,"passwordToggle",2);f([h({attribute:"password-visible",type:Boolean})],O.prototype,"passwordVisible",2);f([h({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],O.prototype,"withoutSpinButtons",2);f([h({type:Boolean,reflect:!0})],O.prototype,"required",2);f([h()],O.prototype,"pattern",2);f([h({type:Number})],O.prototype,"minlength",2);f([h({type:Number})],O.prototype,"maxlength",2);f([h()],O.prototype,"min",2);f([h()],O.prototype,"max",2);f([h()],O.prototype,"step",2);f([h()],O.prototype,"autocapitalize",2);f([h({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="off"),toAttribute:t=>t?"on":"off"}})],O.prototype,"autocorrect",2);f([h()],O.prototype,"autocomplete",2);f([h({type:Boolean})],O.prototype,"autofocus",2);f([h()],O.prototype,"enterkeyhint",2);f([h({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],O.prototype,"spellcheck",2);f([h()],O.prototype,"inputmode",2);f([h({attribute:"with-label",type:Boolean})],O.prototype,"withLabel",2);f([h({attribute:"with-hint",type:Boolean})],O.prototype,"withHint",2);f([nt("step",{waitUntilFirstUpdate:!0})],O.prototype,"handleStepChange",1);O=f([E("wa-input")],O);O.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lf=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kt=class extends st{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){si(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(t){if(super.updated(t),t.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),t.has("disabled")||t.has("forceDisabled")){const e=this.disabled||this.forceDisabled;this.customStates.set("disabled",e),this.setAttribute("aria-disabled",e?"true":"false"),e?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return c`
      <span part="control" class="control">
        ${this.checked?c`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};kt.css=[As,ni,Lf];f([D()],kt.prototype,"checked",2);f([D()],kt.prototype,"forceDisabled",2);f([h({reflect:!0})],kt.prototype,"value",2);f([h({reflect:!0})],kt.prototype,"appearance",2);f([h({reflect:!0})],kt.prototype,"size",2);f([nt("size")],kt.prototype,"handleSizeChange",1);f([h({type:Boolean})],kt.prototype,"disabled",2);kt=f([E("wa-radio")],kt);kt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Af=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ef=(t={})=>{let{validationElement:e,validationProperty:r}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),r||(r="value");const i={observedAttributes:["required"],message:e?.validationMessage,checkValidity(s){const n={message:"",isValid:!0,invalidKeys:[]};return(s.required??s.hasAttribute("required"))&&!s[r]&&(n.message=typeof i.message=="function"?i.message(s):i.message||"",n.isValid=!1,n.invalidKeys.push("valueMissing")),n}};return i};let Tf="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",Rf=(t=21)=>{let e="",r=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=Tf[r[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function mt(t,e,r){const i=s=>Object.is(s,-0)?0:s;return t<e?i(e):t>r?i(r):i(t)}function gd(t=""){return`${t}${Rf()}`}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Z=class extends st{constructor(){super(),this.hasSlotController=new ks(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=t=>{const e=t.target.closest("wa-radio");if(!e||e.disabled||e.forceDisabled||this.disabled)return;const r=this.value;this.value=e.value,e.checked=!0;const i=this.getAllRadios();for(const s of i)e!==s&&(s.checked=!1,s.setAttribute("tabindex","-1"));this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){const t=[Ef({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:gd("__wa-radio")})})];return[...super.validators,...t]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){typeof t=="number"&&(t=String(t)),this.valueHasChanged=!0,this._value=t}handleSizeChange(){si(this.localName,this.size)}get validationTarget(){const t=this.querySelector(":is(wa-radio):not([disabled])");if(t)return t}updated(t){(t.has("disabled")||t.has("size")||t.has("value")||t.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...t){this._value=null,super.formResetCallback(...t),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){const t=this.getAllRadios();if(t.forEach((e,r)=>{this.size&&e.setAttribute("size",this.size),e.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),e.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),e.toggleAttribute("data-wa-radio-first",r===0),e.toggleAttribute("data-wa-radio-inner",r!==0&&r!==t.length-1),e.toggleAttribute("data-wa-radio-last",r===t.length-1),e.forceDisabled=this.disabled}),await Promise.all(t.map(async e=>{await e.updateComplete,e.value===this.value?e.checked=!0:e.checked=!1})),this.disabled)t.forEach(e=>{e.tabIndex=-1});else{const e=t.filter(i=>!i.disabled),r=e.find(i=>i.checked);e.length>0&&(r?e.forEach(i=>{i.tabIndex=i.checked?0:-1}):e.forEach((i,s)=>{i.tabIndex=s===0?0:-1})),t.filter(i=>i.disabled).forEach(i=>{i.tabIndex=-1})}}handleKeyDown(t){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t.key)||this.disabled)return;const e=this.getAllRadios().filter(a=>!a.disabled);if(e.length<=0)return;t.preventDefault();const r=this.value,i=e.find(a=>a.checked)??e[0],s=t.key===" "?0:["ArrowUp","ArrowLeft"].includes(t.key)?-1:1;let n=e.indexOf(i)+s;n||(n=0),n<0&&(n=e.length-1),n>e.length-1&&(n=0);const o=e.some(a=>a.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(a=>{a.checked=!1,o||a.setAttribute("tabindex","-1")}),this.value=e[n].value,e[n].checked=!0,o?e[n].shadowRoot.querySelector("button").focus():(e[n].setAttribute("tabindex","0"),e[n].focus()),this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),t.preventDefault()}focus(t){if(this.disabled)return;const e=this.getAllRadios(),r=e.find(n=>n.checked&&!n.disabled),i=e.find(n=>!n.disabled),s=r||i;s&&s.focus(t)}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),r=this.label?!0:!!t,i=this.hint?!0:!!e;return c`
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
          class=${P({"has-slotted":i})}
          aria-hidden=${i?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};Z.css=[ni,As,Af];Z.shadowRootOptions={...st.shadowRootOptions,delegatesFocus:!0};f([N("slot:not([name])")],Z.prototype,"defaultSlot",2);f([h()],Z.prototype,"label",2);f([h({attribute:"hint"})],Z.prototype,"hint",2);f([h({reflect:!0})],Z.prototype,"name",2);f([h({type:Boolean})],Z.prototype,"disabled",2);f([h({reflect:!0})],Z.prototype,"orientation",2);f([D()],Z.prototype,"value",1);f([h({attribute:"value",reflect:!0})],Z.prototype,"defaultValue",2);f([h({reflect:!0})],Z.prototype,"size",2);f([nt("size")],Z.prototype,"handleSizeChange",1);f([h({type:Boolean,reflect:!0})],Z.prototype,"required",2);f([h({type:Boolean,attribute:"with-label"})],Z.prototype,"withLabel",2);f([h({type:Boolean,attribute:"with-hint"})],Z.prototype,"withHint",2);Z=f([E("wa-radio-group")],Z);Z.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pf=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*vd(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*vd(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Mf(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var mn=typeof window<"u"&&"ontouchstart"in window,wi=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=r=>{const i="touches"in r?r.touches[0].clientX:r.clientX,s="touches"in r?r.touches[0].clientY:r.clientY;this.isDragging||!mn&&r.buttons>1||(this.isDragging=!0,r instanceof PointerEvent&&Mf(this.element,r),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(i,s))},this.handleDragStop=r=>{const i="changedTouches"in r?r.changedTouches[0].clientX:r.clientX,s="changedTouches"in r?r.changedTouches[0].clientY:r.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(i,s)},this.handleDragMove=r=>{const i="touches"in r?r.touches[0].clientX:r.clientX,s="touches"in r?r.touches[0].clientY:r.clientY;window.getSelection()?.removeAllRanges(),this.options.move(i,s)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),mn&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),mn&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const wd="important",Of=" !"+wd,et=Ss(class extends Ls{constructor(t){if(super(t),t.type!==It.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,r)=>{const i=t[r];return i==null?e:e+`${r=r.includes("-")?r:r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(t,[e]){const{style:r}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const i of this.ft)e[i]==null&&(this.ft.delete(i),i.includes("-")?r.removeProperty(i):r[i]=null);for(const i in e){const s=e[i];if(s!=null){this.ft.add(i);const n=typeof s=="string"&&s.endsWith(Of);i.includes("-")||n?r.setProperty(i,n?s.slice(0,-11):s,n?wd:""):r[i]=s}}return dt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function gn(t,e,r){const i=(t-e)/r;return Math.abs(i-Math.round(i))>1e-9}var zf=()=>({observedAttributes:["min","max","step"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]},r=(i,s,n,o)=>{if(typeof document>"u")return"";const a=document.createElement("input");return a.type="range",a.min=String(s),a.max=String(n),a.step=String(o),a.value=String(i),a.checkValidity(),a.validationMessage};if(t.isRange){const i=t.minValue,s=t.maxValue;if(i<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=r(i,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(s>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=r(s,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){const n=gn(i,t.min,t.step),o=gn(s,t.min,t.step);if(n||o){e.isValid=!1,e.invalidKeys.push("stepMismatch");const a=n?i:s;return e.message=r(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{const i=t.value;if(i<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=r(i,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=r(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&gn(i,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=r(i,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),I=class extends st{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new ks(this,"hint","label"),this.localize=new oi(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,zf()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){const e=this._value??this.minValue??0;return mt(e,this.min,this.max)}const t=this._value??this.defaultValue;return mt(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){si(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new wi(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,r)=>{this.setThumbValueFromCoordinates(e,r,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new wi(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,r)=>{this.setThumbValueFromCoordinates(e,r,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new wi(this.track,{start:(e,r)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{const i=this.getValueFromCoordinates(e,r),s=Math.abs(i-this.minValue),n=Math.abs(i-this.maxValue);if(s===n)if(i>this.maxValue)this.activeThumb="max";else if(i<this.minValue)this.activeThumb="min";else{const o=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?r:e,d=this.lastTrackPosition||l;this.lastTrackPosition=l;const u=l>d!==o&&!a||l<d&&a;this.activeThumb=u?"max":"min"}else this.activeThumb=s<=n?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,r,this.activeThumb),this.showRangeTooltips()},move:(e,r)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,r,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new wi(this.slider,{start:(e,r)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,r),this.showTooltip()},move:(e,r)=>{this.setValueFromCoordinates(e,r)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=mt(this.minValue,this.min,this.maxValue),this.maxValue=mt(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){const e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){const e=Number(this.step),r=Number(this.min),i=Number(this.max);t=Math.round((t-r)/e)*e+r,t=mt(t,r,i);const s=n=>(String(n).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(s(e),s(r))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){const r=this.localize.dir()==="rtl",i=this.orientation==="vertical",{top:s,right:n,bottom:o,left:a,height:l,width:d}=this.trackBoundingClientRect,u=i?e:t,p=i?{start:s,end:o,size:l}:{start:a,end:n,size:d},m=(i||r?p.end-u:u-p.start)/p.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*m)}handleBlur(){this.isRange?requestAnimationFrame(()=>{const t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){const e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){const e=this.localize.dir()==="rtl",r=t.target;if(this.disabled||this.readonly||this.isRange&&(r===this.thumbMin?this.activeThumb="min":r===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;const i=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value;let s=i;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),s=this.clampAndRoundToStep(i+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),s=this.clampAndRoundToStep(i-this.step);break;case"Home":t.preventDefault(),s=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),s=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();const n=Math.max(i+(this.max-this.min)/10,i+this.step);s=this.clampAndRoundToStep(n);break;case"PageDown":t.preventDefault();const o=Math.min(i-(this.max-this.min)/10,i-this.step);s=this.clampAndRoundToStep(o);break;case"Enter":fd(t,this);return}s!==i&&(this.isRange?(this.activeThumb==="min"?s>this.maxValue?(this.maxValue=s,this.minValue=s):this.minValue=Math.max(this.min,s):s<this.minValue?(this.minValue=s,this.maxValue=s):this.maxValue=Math.min(this.max,s),this.updateFormValue()):this.value=mt(s,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){const r=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,r){const i=this.getValueFromCoordinates(t,e),s=r==="min"?this.minValue:this.maxValue;r==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),s!==(r==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){const e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(const t of vd())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){const t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=mt(t,this.min,this.maxValue),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){const t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=mt(t,this.minValue,this.max),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),r=this.label?!0:!!t,i=this.hint?!0:!!e,s=this.hasSlotController.test("reference"),n=P({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),o=[];if(this.withMarkers)for(let v=this.min;v<=this.max;v+=this.step)o.push(this.getPercentageFromValue(v));const a=c`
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
        class=${P({"has-slotted":i})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,d=this.withMarkers?c`
          <div id="markers" part="markers">
            ${o.map(v=>c`<span part="marker" class="marker" style=${et({"--position":`${v}%`})}></span>`)}
          </div>
        `:"",u=s?c`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",p=(v,m)=>this.withTooltip?c`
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
                ${typeof this.valueFormatter=="function"?this.valueFormatter(m):this.localize.number(m)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){const v=mt(this.getPercentageFromValue(this.minValue),0,100),m=mt(this.getPercentageFromValue(this.maxValue),0,100);return c`
        ${a}

        <div id="slider" part="slider" class=${n}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${et({"--start":`${Math.min(v,m)}%`,"--end":`${Math.max(v,m)}%`})}
            ></div>

            ${d}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${et({"--position":`${v}%`})}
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
              style=${et({"--position":`${m}%`})}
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

          ${u} ${l}
        </div>

        ${p("thumb-min",this.minValue)} ${p("thumb-max",this.maxValue)}
      `}else{const v=mt(this.getPercentageFromValue(this.value),0,100),m=mt(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return c`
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
              style=${et({"--start":`${m}%`,"--end":`${v}%`})}
            ></div>

            ${d}
            <span id="thumb" part="thumb" style=${et({"--position":`${v}%`})}></span>
          </div>

          ${u} ${l}
        </div>

        ${p("thumb",this.value)}
      `}}};I.formAssociated=!0;I.observeSlots=!0;I.css=[ni,As,Pf];f([N("#slider")],I.prototype,"slider",2);f([N("#thumb")],I.prototype,"thumb",2);f([N("#thumb-min")],I.prototype,"thumbMin",2);f([N("#thumb-max")],I.prototype,"thumbMax",2);f([N("#track")],I.prototype,"track",2);f([N("#tooltip")],I.prototype,"tooltip",2);f([h()],I.prototype,"label",2);f([h({attribute:"hint"})],I.prototype,"hint",2);f([h({reflect:!0})],I.prototype,"name",2);f([h({type:Number,attribute:"min-value"})],I.prototype,"minValue",2);f([h({type:Number,attribute:"max-value"})],I.prototype,"maxValue",2);f([h({attribute:"value",reflect:!0,type:Number})],I.prototype,"defaultValue",2);f([D()],I.prototype,"value",1);f([h({type:Boolean,reflect:!0})],I.prototype,"range",2);f([h({type:Boolean})],I.prototype,"disabled",2);f([h({type:Boolean,reflect:!0})],I.prototype,"readonly",2);f([h({reflect:!0})],I.prototype,"orientation",2);f([h({reflect:!0})],I.prototype,"size",2);f([nt("size")],I.prototype,"handleSizeChange",1);f([h({attribute:"indicator-offset",type:Number})],I.prototype,"indicatorOffset",2);f([h({type:Number})],I.prototype,"min",2);f([h({type:Number})],I.prototype,"max",2);f([h({type:Number})],I.prototype,"step",2);f([h({type:Boolean})],I.prototype,"autofocus",2);f([h({attribute:"tooltip-distance",type:Number})],I.prototype,"tooltipDistance",2);f([h({attribute:"tooltip-placement",reflect:!0})],I.prototype,"tooltipPlacement",2);f([h({attribute:"with-markers",type:Boolean})],I.prototype,"withMarkers",2);f([h({attribute:"with-tooltip",type:Boolean})],I.prototype,"withTooltip",2);f([h({attribute:"with-label",type:Boolean})],I.prototype,"withLabel",2);f([h({attribute:"with-hint",type:Boolean})],I.prototype,"withHint",2);f([h({attribute:!1})],I.prototype,"valueFormatter",2);I=f([E("wa-slider")],I);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var If=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ff=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Df=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bf=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nf=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vf=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jf=ft`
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
`;const oe=Math.min,Bt=Math.max,qi=Math.round,yi=Math.floor,Nt=t=>({x:t,y:t}),Uf={left:"right",right:"left",bottom:"top",top:"bottom"};function yd(t,e,r){return Bt(t,oe(e,r))}function yr(t,e){return typeof t=="function"?t(e):t}function ze(t){return t.split("-")[0]}function br(t){return t.split("-")[1]}function bd(t){return t==="x"?"y":"x"}function Ho(t){return t==="y"?"height":"width"}function Dt(t){const e=t[0];return e==="t"||e==="b"?"y":"x"}function qo(t){return bd(Dt(t))}function Hf(t,e,r){r===void 0&&(r=!1);const i=br(t),s=qo(t),n=Ho(s);let o=s==="x"?i===(r?"end":"start")?"right":"left":i==="start"?"bottom":"top";return e.reference[n]>e.floating[n]&&(o=Ki(o)),[o,Ki(o)]}function qf(t){const e=Ki(t);return[Hn(t),e,Hn(e)]}function Hn(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}const ll=["left","right"],cl=["right","left"],Kf=["top","bottom"],Yf=["bottom","top"];function Wf(t,e,r){switch(t){case"top":case"bottom":return r?e?cl:ll:e?ll:cl;case"left":case"right":return e?Kf:Yf;default:return[]}}function Xf(t,e,r,i){const s=br(t);let n=Wf(ze(t),r==="start",i);return s&&(n=n.map(o=>o+"-"+s),e&&(n=n.concat(n.map(Hn)))),n}function Ki(t){const e=ze(t);return Uf[e]+t.slice(e.length)}function Gf(t){var e,r,i,s;return{top:(e=t.top)!=null?e:0,right:(r=t.right)!=null?r:0,bottom:(i=t.bottom)!=null?i:0,left:(s=t.left)!=null?s:0}}function _d(t){return typeof t!="number"?Gf(t):{top:t,right:t,bottom:t,left:t}}function Yi(t){const{x:e,y:r,width:i,height:s}=t;return{width:i,height:s,top:r,left:e,right:e+i,bottom:r+s,x:e,y:r}}function dl(t,e,r){let{reference:i,floating:s}=t;const n=Dt(e),o=qo(e),a=Ho(o),l=ze(e),d=n==="y",u=i.x+i.width/2-s.width/2,p=i.y+i.height/2-s.height/2,v=i[a]/2-s[a]/2;let m;switch(l){case"top":m={x:u,y:i.y-s.height};break;case"bottom":m={x:u,y:i.y+i.height};break;case"right":m={x:i.x+i.width,y:p};break;case"left":m={x:i.x-s.width,y:p};break;default:m={x:i.x,y:i.y}}const g=br(e);return g&&(m[o]+=v*(g==="end"?1:-1)*(r&&d?-1:1)),m}async function Jf(t,e){var r;e===void 0&&(e={});const{x:i,y:s,platform:n,rects:o,elements:a,strategy:l}=t,{boundary:d="clippingAncestors",rootBoundary:u="viewport",elementContext:p="floating",altBoundary:v=!1,padding:m=0}=yr(e,t),g=_d(m),b=a[v?p==="floating"?"reference":"floating":p],_=Yi(await n.getClippingRect({element:(r=await(n.isElement==null?void 0:n.isElement(b)))==null||r?b:b.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(a.floating)),boundary:d,rootBoundary:u,strategy:l})),S=p==="floating"?{x:i,y:s,width:o.floating.width,height:o.floating.height}:o.reference,x=await(n.getOffsetParent==null?void 0:n.getOffsetParent(a.floating)),k=await(n.isElement==null?void 0:n.isElement(x))&&await(n.getScale==null?void 0:n.getScale(x))||{x:1,y:1},L=Yi(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:S,offsetParent:x,strategy:l}):S);return{top:(_.top-L.top+g.top)/k.y,bottom:(L.bottom-_.bottom+g.bottom)/k.y,left:(_.left-L.left+g.left)/k.x,right:(L.right-_.right+g.right)/k.x}}const Zf=50,Qf=async(t,e,r)=>{const{placement:i="bottom",strategy:s="absolute",middleware:n=[],platform:o}=r,a=o.detectOverflow?o:{...o,detectOverflow:Jf},l=await(o.isRTL==null?void 0:o.isRTL(e));let d=await o.getElementRects({reference:t,floating:e,strategy:s}),{x:u,y:p}=dl(d,i,l),v=i,m=0;const g={};for(let y=0;y<n.length;y++){const b=n[y];if(!b)continue;const{name:_,fn:S}=b,{x,y:k,data:L,reset:T}=await S({x:u,y:p,initialPlacement:i,placement:v,strategy:s,middlewareData:g,rects:d,platform:a,elements:{reference:t,floating:e}});u=x??u,p=k??p,g[_]={...g[_],...L},T&&m<Zf&&(m++,typeof T=="object"&&(T.placement&&(v=T.placement),T.rects&&(d=T.rects===!0?await o.getElementRects({reference:t,floating:e,strategy:s}):T.rects),{x:u,y:p}=dl(d,v,l)),y=-1)}return{x:u,y:p,placement:v,strategy:s,middlewareData:g}},tm=t=>({name:"arrow",options:t,async fn(e){const{x:r,y:i,placement:s,rects:n,platform:o,elements:a,middlewareData:l}=e,{element:d,padding:u=0}=yr(t,e)||{};if(d==null)return{};const p=_d(u),v={x:r,y:i},m=qo(s),g=Ho(m),y=await o.getDimensions(d),b=m==="y",_=b?"top":"left",S=b?"bottom":"right",x=b?"clientHeight":"clientWidth",k=n.reference[g]+n.reference[m]-v[m]-n.floating[g],L=v[m]-n.reference[m],T=await(o.getOffsetParent==null?void 0:o.getOffsetParent(d));let A=T?T[x]:0;(!A||!await(o.isElement==null?void 0:o.isElement(T)))&&(A=a.floating[x]||n.floating[g]);const M=k/2-L/2,tt=A/2-y[g]/2-1,W=oe(p[_],tt),ct=oe(p[S],tt),Zt=A-y[g]-ct,Et=A/2-y[g]/2+M,_t=yd(W,Et,Zt),ye=!l.arrow&&br(s)!=null&&Et!==_t&&n.reference[g]/2-(Et<W?W:ct)-y[g]/2<0,Ot=ye?Et<W?Et-W:Et-Zt:0;return{[m]:v[m]+Ot,data:{[m]:_t,centerOffset:Et-_t-Ot,...ye&&{alignmentOffset:Ot}},reset:ye}}}),em=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var r,i;const{placement:s,middlewareData:n,rects:o,initialPlacement:a,platform:l,elements:d}=e,{mainAxis:u=!0,crossAxis:p=!0,fallbackPlacements:v,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:y=!0,...b}=yr(t,e);if((r=n.arrow)!=null&&r.alignmentOffset)return{};const _=ze(s),S=Dt(a),x=ze(a)===a,k=await(l.isRTL==null?void 0:l.isRTL(d.floating)),L=v||(x||!y?[Ki(a)]:qf(a)),T=g!=="none";!v&&T&&L.push(...Xf(a,y,g,k));const A=[a,...L],M=await l.detectOverflow(e,b),tt=[];let W=((i=n.flip)==null?void 0:i.overflows)||[];if(u&&tt.push(M[_]),p){const _t=Hf(s,o,k);tt.push(M[_t[0]],M[_t[1]])}if(W=[...W,{placement:s,overflows:tt}],!tt.every(_t=>_t<=0)){var ct,Zt;const _t=(((ct=n.flip)==null?void 0:ct.index)||0)+1,ye=A[_t];if(ye&&(!(p==="alignment"?S!==Dt(ye):!1)||W.every(xt=>Dt(xt.placement)===S?xt.overflows[0]>0:!0)))return{data:{index:_t,overflows:W},reset:{placement:ye}};let Ot=(Zt=W.filter(be=>be.overflows[0]<=0).sort((be,xt)=>be.overflows[1]-xt.overflows[1])[0])==null?void 0:Zt.placement;if(!Ot)switch(m){case"bestFit":{var Et;const be=(Et=W.filter(xt=>{if(T){const Qt=Dt(xt.placement);return Qt===S||Qt==="y"}return!0}).map(xt=>[xt.placement,xt.overflows.filter(Qt=>Qt>0).reduce((Qt,ap)=>Qt+ap,0)]).sort((xt,Qt)=>xt[1]-Qt[1])[0])==null?void 0:Et[0];be&&(Ot=be);break}case"initialPlacement":Ot=a;break}if(s!==Ot)return{reset:{placement:Ot}}}return{}}}},rm=new Set(["left","top"]);async function im(t,e){const{placement:r,platform:i,elements:s}=t,n=await(i.isRTL==null?void 0:i.isRTL(s.floating)),o=ze(r),a=br(r),l=Dt(r)==="y",d=rm.has(o)?-1:1,u=n&&l?-1:1,p=yr(e,t);let{mainAxis:v,crossAxis:m,alignmentAxis:g}=typeof p=="number"?{mainAxis:p,crossAxis:0,alignmentAxis:null}:{mainAxis:p.mainAxis||0,crossAxis:p.crossAxis||0,alignmentAxis:p.alignmentAxis};return a&&typeof g=="number"&&(m=a==="end"?g*-1:g),l?{x:m*u,y:v*d}:{x:v*d,y:m*u}}const sm=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var r,i;const{x:s,y:n,placement:o,middlewareData:a}=e,l=await im(e,t);return o===((r=a.offset)==null?void 0:r.placement)&&(i=a.arrow)!=null&&i.alignmentOffset?{}:{x:s+l.x,y:n+l.y,data:{...l,placement:o}}}}},nm=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){const{x:r,y:i,placement:s,platform:n}=e,{mainAxis:o=!0,crossAxis:a=!1,limiter:l={fn:S=>{let{x,y:k}=S;return{x,y:k}}},...d}=yr(t,e),u={x:r,y:i},p=await n.detectOverflow(e,d),v=Dt(s),m=bd(v);let g=u[m],y=u[v];const b=(S,x)=>yd(x+p[S==="y"?"top":"left"],x,x-p[S==="y"?"bottom":"right"]);o&&(g=b(m,g)),a&&(y=b(v,y));const _=l.fn({...e,[m]:g,[v]:y});return{..._,data:{x:_.x-r,y:_.y-i,enabled:{[m]:o,[v]:a}}}}}},om=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){const{placement:r,rects:i,platform:s,elements:n}=e,{apply:o=()=>{},...a}=yr(t,e),l=await s.detectOverflow(e,a),d=ze(r),u=br(r),p=Dt(r)==="y",{width:v,height:m}=i.floating;let g,y;d==="top"||d==="bottom"?(g=d,y=u===(await(s.isRTL==null?void 0:s.isRTL(n.floating))?"start":"end")?"left":"right"):(y=d,g=u==="end"?"top":"bottom");const b=m-l.top-l.bottom,_=v-l.left-l.right,S=oe(m-l[g],b),x=oe(v-l[y],_),k=e.middlewareData.shift,L=!k;let T=S,A=x;k!=null&&k.enabled.x&&(A=_),k!=null&&k.enabled.y&&(T=b),L&&!u&&(p?A=v-2*Bt(l.left,l.right):T=m-2*Bt(l.top,l.bottom)),await o({...e,availableWidth:A,availableHeight:T});const M=await s.getDimensions(n.floating);return v!==M.width||m!==M.height?{reset:{rects:!0}}:{}}}};function Es(){return typeof window<"u"}function _r(t){return xd(t)?(t.nodeName||"").toLowerCase():"#document"}function ot(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function Wt(t){var e;return(e=(xd(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function xd(t){return Es()?t instanceof Node||t instanceof ot(t).Node:!1}function Rt(t){return Es()?t instanceof Element||t instanceof ot(t).Element:!1}function ge(t){return Es()?t instanceof HTMLElement||t instanceof ot(t).HTMLElement:!1}function ul(t){return!Es()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof ot(t).ShadowRoot}function Ts(t){const{overflow:e,overflowX:r,overflowY:i,display:s}=Pt(t);return/auto|scroll|overlay|hidden|clip/.test(e+i+r)&&s!=="inline"&&s!=="contents"}function am(t){return/^(table|td|th)$/.test(_r(t))}function Rs(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}const lm=/transform|translate|scale|rotate|perspective|filter/,cm=/paint|layout|strict|content/,Ce=t=>!!t&&t!=="none";let vn;function Ps(t){const e=Rt(t)?Pt(t):t;return Ce(e.transform)||Ce(e.translate)||Ce(e.scale)||Ce(e.rotate)||Ce(e.perspective)||!Ko()&&(Ce(e.backdropFilter)||Ce(e.filter))||lm.test(e.willChange||"")||cm.test(e.contain||"")}function dm(t){let e=Ie(t);for(;ge(e)&&!qr(e);){if(Ps(e))return e;if(Rs(e))return null;e=Ie(e)}return null}function Ko(){return vn==null&&(vn=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),vn}function qr(t){return/^(html|body|#document)$/.test(_r(t))}function Pt(t){return ot(t).getComputedStyle(t)}function Ms(t){return Rt(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function Ie(t){if(_r(t)==="html")return t;const e=t.assignedSlot||t.parentNode||ul(t)&&t.host||Wt(t);return ul(e)?e.host:e}function Cd(t){const e=Ie(t);return qr(e)?(t.ownerDocument||t).body:ge(e)&&Ts(e)?e:Cd(e)}function dr(t,e,r){var i;e===void 0&&(e=[]),r===void 0&&(r=!0);const s=Cd(t),n=s===((i=t.ownerDocument)==null?void 0:i.body),o=ot(s);if(n){const a=qn(o);return e.concat(o,o.visualViewport||[],Ts(s)?s:[],a&&r?dr(a):[])}else return e.concat(s,dr(s,[],r))}function qn(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function $d(t){const e=Pt(t);let r=parseFloat(e.width)||0,i=parseFloat(e.height)||0;const s=ge(t),n=s?t.offsetWidth:r,o=s?t.offsetHeight:i,a=qi(r)!==n||qi(i)!==o;return a&&(r=n,i=o),{width:r,height:i,$:a}}function Yo(t){return Rt(t)?t:t.contextElement}function rr(t){const e=Yo(t);if(!ge(e))return Nt(1);const r=e.getBoundingClientRect(),{width:i,height:s,$:n}=$d(e);let o=(n?qi(r.width):r.width)/i,a=(n?qi(r.height):r.height)/s;return(!o||!Number.isFinite(o))&&(o=1),(!a||!Number.isFinite(a))&&(a=1),{x:o,y:a}}const um=Nt(0);function kd(t){const e=ot(t);return!Ko()||!e.visualViewport?um:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function hm(t,e,r){return e===void 0&&(e=!1),!!r&&e&&r===ot(t)}function Fe(t,e,r,i){e===void 0&&(e=!1),r===void 0&&(r=!1);const s=t.getBoundingClientRect(),n=Yo(t);let o=Nt(1);e&&(i?Rt(i)&&(o=rr(i)):o=rr(t));const a=hm(n,r,i)?kd(n):Nt(0);let l=(s.left+a.x)/o.x,d=(s.top+a.y)/o.y,u=s.width/o.x,p=s.height/o.y;if(n&&i){const v=ot(n),m=Rt(i)?ot(i):i;let g=v,y=qn(g);for(;y&&m!==g;){const b=rr(y),_=y.getBoundingClientRect(),S=Pt(y),x=_.left+(y.clientLeft+parseFloat(S.paddingLeft))*b.x,k=_.top+(y.clientTop+parseFloat(S.paddingTop))*b.y;l*=b.x,d*=b.y,u*=b.x,p*=b.y,l+=x,d+=k,g=ot(y),y=qn(g)}}return Yi({width:u,height:p,x:l,y:d})}function Os(t,e){const r=Ms(t).scrollLeft;return e?e.left+r:Fe(Wt(t)).left+r}function Sd(t,e){const r=t.getBoundingClientRect(),i=r.left+e.scrollLeft-Os(t,r),s=r.top+e.scrollTop;return{x:i,y:s}}function pm(t){let{elements:e,rect:r,offsetParent:i,strategy:s}=t;const n=s==="fixed",o=Wt(i),a=e?Rs(e.floating):!1;if(i===o||a&&n)return r;let l={scrollLeft:0,scrollTop:0},d=Nt(1);const u=Nt(0),p=ge(i);if((p||!n)&&((_r(i)!=="body"||Ts(o))&&(l=Ms(i)),p)){const m=Fe(i);d=rr(i),u.x=m.x+i.clientLeft,u.y=m.y+i.clientTop}const v=o&&!p&&!n?Sd(o,l):Nt(0);return{width:r.width*d.x,height:r.height*d.y,x:r.x*d.x-l.scrollLeft*d.x+u.x+v.x,y:r.y*d.y-l.scrollTop*d.y+u.y+v.y}}function fm(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function mm(t){const e=Ms(t),r=t.ownerDocument.body,i=Bt(t.scrollWidth,t.clientWidth,r.scrollWidth,r.clientWidth),s=Bt(t.scrollHeight,t.clientHeight,r.scrollHeight,r.clientHeight);let n=-e.scrollLeft+Os(t);const o=-e.scrollTop;return Pt(r).direction==="rtl"&&(n+=Bt(t.clientWidth,r.clientWidth)-i),{width:i,height:s,x:n,y:o}}const gm=25;function vm(t,e,r){r===void 0&&(r="viewport");const i=r==="layoutViewport",s=ot(t),n=Wt(t),o=s.visualViewport;let a=n.clientWidth,l=n.clientHeight,d=0,u=0;if(o){const v=!Ko()||e==="fixed";i?v||(d=-o.offsetLeft,u=-o.offsetTop):(a=o.width,l=o.height,v&&(d=o.offsetLeft,u=o.offsetTop))}if(Os(n)<=0){const v=n.ownerDocument,m=v.body,g=getComputedStyle(m),y=v.compatMode==="CSS1Compat"&&parseFloat(g.marginLeft)+parseFloat(g.marginRight)||0,b=Math.abs(n.clientWidth-m.clientWidth-y),_=getComputedStyle(n).scrollbarGutter==="stable both-edges"?b/2:b;_<=gm&&(a-=_)}return{width:a,height:l,x:d,y:u}}function wm(t,e){const r=Fe(t,!0,e==="fixed"),i=r.top+t.clientTop,s=r.left+t.clientLeft,n=rr(t),o=t.clientWidth*n.x,a=t.clientHeight*n.y,l=s*n.x,d=i*n.y;return{width:o,height:a,x:l,y:d}}function hl(t,e,r){let i;if(e==="viewport"||e==="layoutViewport")i=vm(t,r,e);else if(e==="document")i=mm(Wt(t));else if(Rt(e))i=wm(e,r);else{const s=kd(t);i={x:e.x-s.x,y:e.y-s.y,width:e.width,height:e.height}}return Yi(i)}function ym(t,e){const r=e.get(t);if(r)return r;let i=dr(t,[],!1).filter(a=>Rt(a)&&_r(a)!=="body"),s=null;const n=Pt(t).position==="fixed";let o=n?Ie(t):t;for(;Rt(o)&&!qr(o);){const a=Pt(o),l=Ps(o),d=s?s.position:n?"fixed":"";!l&&(d==="fixed"||d==="absolute"&&a.position==="static")?i=i.filter(p=>p!==o):s=a,o=Ie(o)}return e.set(t,i),i}function bm(t){let{element:e,boundary:r,rootBoundary:i,strategy:s}=t;const o=[...r==="clippingAncestors"?Rs(e)?[]:ym(e,this._c):[].concat(r),i],a=hl(e,o[0],s);let l=a.top,d=a.right,u=a.bottom,p=a.left;for(let v=1;v<o.length;v++){const m=hl(e,o[v],s);l=Bt(m.top,l),d=oe(m.right,d),u=oe(m.bottom,u),p=Bt(m.left,p)}return{width:d-p,height:u-l,x:p,y:l}}function _m(t){const{width:e,height:r}=$d(t);return{width:e,height:r}}function xm(t,e,r){const i=ge(e),s=Wt(e),n=r==="fixed",o=Fe(t,!0,n,e);let a={scrollLeft:0,scrollTop:0};const l=Nt(0);if((i||!n)&&((_r(e)!=="body"||Ts(s))&&(a=Ms(e)),i)){const v=Fe(e,!0,n,e);l.x=v.x+e.clientLeft,l.y=v.y+e.clientTop}!i&&s&&(l.x=Os(s));const d=s&&!i&&!n?Sd(s,a):Nt(0),u=o.left+a.scrollLeft-l.x-d.x,p=o.top+a.scrollTop-l.y-d.y;return{x:u,y:p,width:o.width,height:o.height}}function wn(t){return Pt(t).position==="static"}function pl(t,e){if(!ge(t)||Pt(t).position==="fixed")return null;if(e)return e(t);let r=t.offsetParent;return Wt(t)===r&&(r=r.ownerDocument.body),r}function Ld(t,e){const r=ot(t);if(Rs(t))return r;if(!ge(t)){let s=Ie(t);for(;s&&!qr(s);){if(Rt(s)&&!wn(s))return s;s=Ie(s)}return r}let i=pl(t,e);for(;i&&am(i)&&wn(i);)i=pl(i,e);return i&&qr(i)&&wn(i)&&!Ps(i)?r:i||dm(t)||r}const Cm=async function(t){const e=this.getOffsetParent||Ld,r=this.getDimensions,i=await r(t.floating);return{reference:xm(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function $m(t){return Pt(t).direction==="rtl"}const Ri={convertOffsetParentRelativeRectToViewportRelativeRect:pm,getDocumentElement:Wt,getClippingRect:bm,getOffsetParent:Ld,getElementRects:Cm,getClientRects:fm,getDimensions:_m,getScale:rr,isElement:Rt,isRTL:$m};function Ad(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function km(t,e,r){let i=null,s;const n=Wt(t);function o(){var u;clearTimeout(s),(u=i)==null||u.disconnect(),i=null}function a(u,p){u===void 0&&(u=!1),p===void 0&&(p=1),o();const v=t.getBoundingClientRect(),{left:m,top:g,width:y,height:b}=v;if(u||e(),!y||!b)return;const _=yi(g),S=yi(n.clientWidth-(m+y)),x=yi(n.clientHeight-(g+b)),k=yi(m),T={rootMargin:-_+"px "+-S+"px "+-x+"px "+-k+"px",threshold:Bt(0,oe(1,p))||1};let A=!0;function M(tt){const W=tt[0].intersectionRatio;if(!Ad(v,t.getBoundingClientRect()))return a();if(W!==p){if(!A)return a();W?a(!1,W):s=setTimeout(()=>{a(!1,1e-7)},1e3)}A=!1}try{i=new IntersectionObserver(M,{...T,root:n.ownerDocument})}catch{i=new IntersectionObserver(M,T)}i.observe(t)}const l=ot(t),d=()=>a(r);return l.addEventListener("resize",d),a(!0),()=>{l.removeEventListener("resize",d),o()}}function Sm(t,e,r,i){i===void 0&&(i={});const{ancestorScroll:s=!0,ancestorResize:n=!0,elementResize:o=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=i,d=Yo(t),u=s||n?[...d?dr(d):[],...e?dr(e):[]]:[];u.forEach(_=>{s&&_.addEventListener("scroll",r),n&&_.addEventListener("resize",r)});const p=d&&a?km(d,r,n):null;let v=-1,m=null;o&&(m=new ResizeObserver(_=>{let[S]=_;S&&S.target===d&&m&&e&&(m.unobserve(e),cancelAnimationFrame(v),v=requestAnimationFrame(()=>{var x;(x=m)==null||x.observe(e)})),r()}),d&&!l&&m.observe(d),e&&m.observe(e));let g,y=l?Fe(t):null;l&&b();function b(){const _=Fe(t);y&&!Ad(y,_)&&r(),y=_,g=requestAnimationFrame(b)}return r(),()=>{var _;u.forEach(S=>{s&&S.removeEventListener("scroll",r),n&&S.removeEventListener("resize",r)}),p?.(),(_=m)==null||_.disconnect(),m=null,l&&cancelAnimationFrame(g)}}const Lm=sm,Am=nm,Em=em,fl=om,Tm=tm,Rm=(t,e,r)=>{const i=new Map,s=r??{},n={...Ri,...s.platform,_c:i};return Qf(t,e,{...s,platform:n})};function Pm(t){return Mm(t)}function yn(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function Mm(t){for(let e=t;e;e=yn(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=yn(t);e;e=yn(e)){if(!(e instanceof Element))continue;const r=getComputedStyle(e);if(r.display!=="contents"&&(r.position!=="static"||Ps(r)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ml(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var Om=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),B=class extends me{constructor(){super(...arguments),this.localize=new oi(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){const t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),r=this.placement.includes("top")||this.placement.includes("bottom");let i=0,s=0,n=0,o=0,a=0,l=0,d=0,u=0;r?t.top<e.top?(i=t.left,s=t.bottom,n=t.right,o=t.bottom,a=e.left,l=e.top,d=e.right,u=e.top):(i=e.left,s=e.bottom,n=e.right,o=e.bottom,a=t.left,l=t.top,d=t.right,u=t.top):t.left<e.left?(i=t.right,s=t.top,n=e.left,o=e.top,a=t.right,l=t.bottom,d=e.left,u=e.bottom):(i=e.right,s=e.top,n=t.left,o=t.top,a=e.right,l=e.bottom,d=t.left,u=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${i}px`),this.style.setProperty("--hover-bridge-top-left-y",`${s}px`),this.style.setProperty("--hover-bridge-top-right-x",`${n}px`),this.style.setProperty("--hover-bridge-top-right-y",`${o}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${d}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${u}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Om,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||ml(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();const t=Sm(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;const t=[Lm({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(fl({apply:({rects:i})=>{const s=this.sync==="width"||this.sync==="both",n=this.sync==="height"||this.sync==="both";this.popup.style.width=s?`${i.reference.width}px`:"",this.popup.style.height=n?`${i.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!ml(this.anchor)&&this.boundary==="scroll"&&(e=dr(this.anchorEl).filter(i=>i instanceof Element)),this.flip&&t.push(Em({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(Am({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(fl({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:i,availableHeight:s})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${s}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${i}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(Tm({element:this.arrowEl,padding:this.arrowPadding}));const r=this.SUPPORTS_POPOVER?i=>Ri.getOffsetParent(i,Pm):Ri.getOffsetParent;Rm(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Ri,getOffsetParent:r}}).then(({x:i,y:s,middlewareData:n,placement:o})=>{const a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[o.split("-")[0]];if(this.setAttribute("data-current-placement",o),Object.assign(this.popup.style,{left:`${i}px`,top:`${s}px`}),this.arrow){const d=n.arrow.x,u=n.arrow.y;let p="",v="",m="",g="";if(this.arrowPlacement==="start"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof u=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",v=a?y:"",g=a?"":y}else if(this.arrowPlacement==="end"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";v=a?"":y,g=a?y:"",m=typeof u=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(g=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof u=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(g=typeof d=="number"?`${d}px`:"",p=typeof u=="number"?`${u}px`:"");Object.assign(this.arrowEl.style,{top:p,right:v,bottom:m,left:g,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Vf)}render(){return c`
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
    `}};B.css=jf;f([N(".popup")],B.prototype,"popup",2);f([N(".arrow")],B.prototype,"arrowEl",2);f([h({attribute:!1,type:Boolean})],B.prototype,"SUPPORTS_POPOVER",2);f([h()],B.prototype,"anchor",2);f([h({type:Boolean,reflect:!0})],B.prototype,"active",2);f([h({reflect:!0})],B.prototype,"placement",2);f([h()],B.prototype,"boundary",2);f([h({type:Number})],B.prototype,"distance",2);f([h({type:Number})],B.prototype,"skidding",2);f([h({type:Boolean})],B.prototype,"arrow",2);f([h({attribute:"arrow-placement"})],B.prototype,"arrowPlacement",2);f([h({attribute:"arrow-padding",type:Number})],B.prototype,"arrowPadding",2);f([h({type:Boolean})],B.prototype,"flip",2);f([h({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],B.prototype,"flipFallbackPlacements",2);f([h({attribute:"flip-fallback-strategy"})],B.prototype,"flipFallbackStrategy",2);f([h({type:Object})],B.prototype,"flipBoundary",2);f([h({attribute:"flip-padding",type:Number})],B.prototype,"flipPadding",2);f([h({type:Boolean})],B.prototype,"shift",2);f([h({type:Object})],B.prototype,"shiftBoundary",2);f([h({attribute:"shift-padding",type:Number})],B.prototype,"shiftPadding",2);f([h({attribute:"auto-size"})],B.prototype,"autoSize",2);f([h()],B.prototype,"sync",2);f([h({type:Object})],B.prototype,"autoSizeBoundary",2);f([h({attribute:"auto-size-padding",type:Number})],B.prototype,"autoSizePadding",2);f([h({attribute:"hover-bridge",type:Boolean})],B.prototype,"hoverBridge",2);B=f([E("wa-popup")],B);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Le=[];function zm(t){Kn(t),Le.push(t)}function Kn(t){for(let e=Le.length-1;e>=0;e--)if(Le[e]===t){Le.splice(e,1);break}}function Im(t){return Le.length>0&&Le[Le.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function gl(t,e){return new Promise(r=>{function i(s){s.target===t&&(t.removeEventListener(e,i),r())}t.addEventListener(e,i)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function vl(t,e){t.getAnimations(),t.classList.add(e),await new Promise(i=>requestAnimationFrame(()=>i()));const r=[];for(const i of t.getAnimations())i instanceof CSSAnimation&&i.effect?.getComputedTiming().endTime!==1/0&&r.push(i.finished);await Promise.allSettled(r),t.classList.remove(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function wl(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var K=class extends me{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&Im(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{const e=t.relatedTarget,r=!!(e&&this.anchor&&wl(this.anchor,e)),i=!!(e&&wl(this,e));r||i||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=gd("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Kn(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){const i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);i.includes(e)||(i.push(e),t.setAttribute("aria-labelledby",i.join(" ")))}removeFromAriaLabelledBy(t,e){const s=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(n=>n!==e);s.length>0?t.setAttribute("aria-labelledby",s.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}const t=new Ff;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),zm(this)),this.body.hidden=!1,this.popup.active=!0,await vl(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Nf)}else{const t=new Df;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Kn(this),await vl(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Bf)}}handleForChange(){const t=this.getRootNode?.();if(!t)return;const e=this.for?t.getElementById?.(this.for):null,r=this.anchor;if(e===r)return;this.dismissedByPress=!1;const{signal:i}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:i}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:i}),e.addEventListener("click",this.handleClick,{signal:i}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:i}),e.addEventListener("mouseover",this.handleMouseOver,{signal:i}),e.addEventListener("mouseout",this.handleMouseOut,{signal:i})),r&&(this.removeFromAriaLabelledBy(r,this.id),r.removeEventListener("blur",this.handleBlur,{capture:!0}),r.removeEventListener("focus",this.handleFocus,{capture:!0}),r.removeEventListener("click",this.handleClick),r.removeEventListener("pointerdown",this.handlePointerDown),r.removeEventListener("mouseover",this.handleMouseOver),r.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,gl(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,gl(this,"wa-after-hide")}render(){return c`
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
    `}};K.css=If;K.dependencies={"wa-popup":B};f([N("slot:not([name])")],K.prototype,"defaultSlot",2);f([N(".body")],K.prototype,"body",2);f([N("wa-popup")],K.prototype,"popup",2);f([h()],K.prototype,"placement",2);f([h({type:Boolean,reflect:!0})],K.prototype,"disabled",2);f([h({type:Number})],K.prototype,"distance",2);f([h({type:Boolean,reflect:!0})],K.prototype,"open",2);f([h({type:Number})],K.prototype,"skidding",2);f([h({attribute:"show-delay",type:Number})],K.prototype,"showDelay",2);f([h({attribute:"hide-delay",type:Number})],K.prototype,"hideDelay",2);f([h()],K.prototype,"trigger",2);f([h({attribute:"without-arrow",type:Boolean,reflect:!0})],K.prototype,"withoutArrow",2);f([h()],K.prototype,"for",2);f([D()],K.prototype,"anchor",2);f([nt("open",{waitUntilFirstUpdate:!0})],K.prototype,"handleOpenChange",1);f([nt("for")],K.prototype,"handleForChange",1);f([nt(["distance","placement","skidding"])],K.prototype,"handleOptionsChange",1);f([nt("disabled")],K.prototype,"handleDisabledChange",1);K=f([E("wa-tooltip")],K);const Yn="ms-theme",Ed="(prefers-color-scheme: dark)";function Td(t){return t==="dark"||t==="light"?t:"system"}function Fm(t,e){return t==="system"?e?"dark":"light":t}function Rd(){try{return Td(localStorage.getItem(Yn))}catch{return"system"}}function Dm(t){try{t==="system"?localStorage.removeItem(Yn):localStorage.setItem(Yn,t)}catch{}Pd(t)}function Pd(t){const e=Fm(t,matchMedia(Ed).matches);document.documentElement.setAttribute("data-theme",e);const r=document.querySelector('meta[name="theme-color"]'),i=r?.dataset[e];i&&r?.setAttribute("content",i)}function Bm(){return document.documentElement.getAttribute("data-theme")==="dark"}function Nm(){matchMedia(Ed).addEventListener("change",()=>{const t=Rd();t==="system"&&Pd(t)})}function Vm(){const t=()=>{const e=Bm();document.documentElement.classList.toggle("wa-dark",e),document.documentElement.classList.toggle("wa-light",!e)};t(),new MutationObserver(t).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]})}const jm='input, textarea, wa-input, wa-textarea, [contenteditable="true"]';function Um(){return navigator.standalone===!0&&navigator.maxTouchPoints>0?Math.max(innerHeight,outerHeight):innerHeight}function Hm(){const t=document.documentElement,e=()=>{if(visualViewport&&visualViewport.scale!==1)return;t.style.setProperty("--ms-app-height",`${Um()}px`),(scrollX!==0||scrollY!==0)&&!document.activeElement?.closest(jm)&&scrollTo(0,0)};e(),addEventListener("resize",e),addEventListener("scroll",e),addEventListener("focusout",()=>setTimeout(e))}const Md="/auth/dropbox/",qm="/auth/dropbox",ur="/library",$t={radio:"/radio",youtube:"/youtube",playlists:"/playlists",player:"/player",settings:"/settings"},Km=["countries","genres","languages"],Od=["country","genre","language"];function Wo(){const[t]=location.hash.slice(1).split("?");return t.startsWith("/")?t:"/"}function zd(){const t=location.hash.slice(1),e=t.indexOf("?");return new URLSearchParams(e===-1?"":t.slice(e+1))}function Ae(t){return`#${t}`}function Ym(t){return t.startsWith("#")?t.slice(1):t}function Id(t){const e=t.replace(/\/+$/,"");switch(e){case qm:return{page:"auth-callback"};case $t.player:return{page:"player"};case $t.settings:return{page:"settings"};case $t.playlists:return{page:"playlists"};case $t.youtube:return{page:"youtube"}}const r=e2(e.split("/").slice(1));if(!r)return;const[i,...s]=r;switch(i){case"playlists":return s.length===1?{page:"playlists",playlistId:s[0]}:void 0;case"radio":{const n=Xm(s);return n&&{page:"radio",radio:n}}case"library":return Wm(s);default:return}}function Wm([t,...e]){switch(t){case void 0:return{page:"library"};case"dropbox":return{page:"library",source:"dropbox",folder:e};default:return}}function Xm([t,...e]){if(t===void 0)return{view:"home"};if(t!=="find")return;if(e.length===0)return{view:"find"};if(e.length===1)return Km.includes(e[0])?{view:"list",list:e[0]}:void 0;const r=Gm(e);return r&&{view:"stations",filter:r}}function Gm(t){if(t.length%2!==0)return;const e={};for(let r=0;r<t.length;r+=2){const i=Od.find(n=>n===t[r]),s=t[r+1];if(!i||e[i]!==void 0||!s||i==="country"&&!/^[A-Z]{2}$/.test(s))return;e[i]=s}return e}function ae(t){return`${ur}/dropbox${t.map(e=>`/${encodeURIComponent(e)}`).join("")}`}function re(t){const e=$t.radio;switch(t.view){case"home":return e;case"find":return`${e}/find`;case"list":return`${e}/find/${t.list}`;case"stations":{const{filter:r}=t,i=Od.flatMap(s=>{const n=r[s];return n?[`/${s}/${encodeURIComponent(n)}`]:[]});return`${e}/find${i.join("")}`}}}function yl(){return $t.youtube}function Jm(){return $t.settings}function Ee(t){return t===void 0?$t.playlists:`${$t.playlists}/${encodeURIComponent(t)}`}function Zm(t,e){if(!(t.page!=="library"||e.page!=="library"||t.source!=="dropbox"||e.source!=="dropbox")&&e.folder.length!==t.folder.length)return e.folder.length>t.folder.length?"dive":"back"}function Qm(t,e){return t.page==="player"!=(e.page==="player")}function Nr(t,e=ur){return t==="library"?e:$t[t]}function t2(t,e){const r=t.replace(/\/+$/,"")||"/";return(r==="/"||r===ur)&&e.fresh&&e.picksUp?$t.player:void 0}function e2(t){try{return t.filter(Boolean).map(decodeURIComponent)}catch(e){if(e instanceof URIError)return;throw e}}function V(t,e={}){const r=ai(),i={};e.dive&&(i.dive=!0),e.reveal!==void 0&&(i.reveal=e.reveal),r&&e.replace&&(i.overlay=!0),e.replace||r?history.replaceState(i,"",Ae(t)):history.pushState(i,"",Ae(t)),window.dispatchEvent(new PopStateEvent("popstate"))}function r2(t){if(!ai()){V(t,{replace:!0});return}window.addEventListener("popstate",()=>V(t,{replace:!0}),{once:!0}),history.back()}function i2(){if(ai())return;const t={overlay:!0};history.pushState(t,"",location.href)}function ai(){return history.state?.overlay===!0}function s2(){const t=history.state;if(typeof t?.reveal!="string")return;const{reveal:e,...r}=t;return history.replaceState(r,"",location.href),e}function Fd(){return history.state?.dive===!0}function Xo(t){Fd()?history.back():V(t,{replace:!0})}function Q(t){return`Minified Redux error #${t}; visit https://redux.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}var n2=typeof Symbol=="function"&&Symbol.observable||"@@observable",bl=n2,bn=()=>Math.random().toString(36).substring(7).split("").join("."),o2={INIT:`@@redux/INIT${bn()}`,REPLACE:`@@redux/REPLACE${bn()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${bn()}`},Wi=o2;function Go(t){if(typeof t!="object"||t===null)return!1;let e=t;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(t)===e||Object.getPrototypeOf(t)===null}function Dd(t,e,r){if(typeof t!="function")throw new Error(Q(2));if(typeof e=="function"&&typeof r=="function"||typeof r=="function"&&typeof arguments[3]=="function")throw new Error(Q(0));if(typeof e=="function"&&typeof r>"u"&&(r=e,e=void 0),typeof r<"u"){if(typeof r!="function")throw new Error(Q(1));return r(Dd)(t,e)}let i=t,s=e,n=new Map,o=n,a=0,l=!1;function d(){o===n&&(o=new Map,n.forEach((b,_)=>{o.set(_,b)}))}function u(){if(l)throw new Error(Q(3));return s}function p(b){if(typeof b!="function")throw new Error(Q(4));if(l)throw new Error(Q(5));let _=!0;d();const S=a++;return o.set(S,b),function(){if(_){if(l)throw new Error(Q(6));_=!1,d(),o.delete(S),n=null}}}function v(b){if(!Go(b))throw new Error(Q(7));if(typeof b.type>"u")throw new Error(Q(8));if(typeof b.type!="string")throw new Error(Q(17));if(l)throw new Error(Q(9));try{l=!0,s=i(s,b)}finally{l=!1}return(n=o).forEach(S=>{S()}),b}function m(b){if(typeof b!="function")throw new Error(Q(10));i=b,v({type:Wi.REPLACE})}function g(){const b=p;return{subscribe(_){if(typeof _!="object"||_===null)throw new Error(Q(11));function S(){const k=_;k.next&&k.next(u())}return S(),{unsubscribe:b(S)}},[bl](){return this}}}return v({type:Wi.INIT}),{dispatch:v,subscribe:p,getState:u,replaceReducer:m,[bl]:g}}function a2(t){Object.keys(t).forEach(e=>{const r=t[e];if(typeof r(void 0,{type:Wi.INIT})>"u")throw new Error(Q(12));if(typeof r(void 0,{type:Wi.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Q(13))})}function l2(t){const e=Object.keys(t),r={};for(let n=0;n<e.length;n++){const o=e[n];typeof t[o]=="function"&&(r[o]=t[o])}const i=Object.keys(r);let s;try{a2(r)}catch(n){s=n}return function(o={},a){if(s)throw s;let l=!1;const d={};for(let u=0;u<i.length;u++){const p=i[u],v=r[p],m=o[p],g=v(m,a);if(typeof g>"u")throw a&&a.type,new Error(Q(14));d[p]=g,l=l||g!==m}return l=l||i.length!==Object.keys(o).length,l?d:o}}function Xi(...t){return t.length===0?e=>e:t.length===1?t[0]:t.reduce((e,r)=>(...i)=>e(r(...i)))}function c2(...t){return e=>(r,i)=>{const s=e(r,i);let n=()=>{throw new Error(Q(15))};const o={getState:s.getState,dispatch:(l,...d)=>n(l,...d)},a=t.map(l=>l(o));return n=Xi(...a)(s.dispatch),{...s,dispatch:n}}}function Jo(t){return Go(t)&&"type"in t&&typeof t.type=="string"}var Bd=Symbol.for("immer-nothing"),_l=Symbol.for("immer-draftable"),rt=Symbol.for("immer-state");function Ct(t,...e){throw new Error(`[Immer] minified error nr: ${t}. Full error at: https://bit.ly/3cXEKWf`)}var ut=Object,hr=ut.getPrototypeOf,Gi="constructor",zs="prototype",Wn="configurable",Ji="enumerable",Pi="writable",Kr="value",bt=t=>!!t&&!!t[rt];function St(t){return t?Nd(t)||Fs(t)||!!t[_l]||!!t[Gi]?.[_l]||Ds(t)||Bs(t):!1}var d2=ut[zs][Gi].toString(),xl=new WeakMap;function Nd(t){if(!t||!Zo(t))return!1;const e=hr(t);if(e===null||e===ut[zs])return!0;const r=ut.hasOwnProperty.call(e,Gi)&&e[Gi];if(r===Object)return!0;if(!Ze(r))return!1;let i=xl.get(r);return i===void 0&&(i=Function.toString.call(r),xl.set(r,i)),i===d2}function Is(t,e,r=!0){li(t)===0?(r?Reflect.ownKeys(t):ut.keys(t)).forEach(s=>{e(s,t[s],t)}):t.forEach((i,s)=>e(s,i,t))}function li(t){const e=t[rt];return e?e.type_:Fs(t)?1:Ds(t)?2:Bs(t)?3:0}var Cl=(t,e,r=li(t))=>r===2?t.has(e):ut[zs].hasOwnProperty.call(t,e),Xn=(t,e,r=li(t))=>r===2?t.get(e):t[e],Zi=(t,e,r,i=li(t))=>{i===2?t.set(e,r):i===3?t.add(r):t[e]=r};function u2(t,e){return t===e?t!==0||1/t===1/e:t!==t&&e!==e}var Fs=Array.isArray,Ds=t=>t instanceof Map,Bs=t=>t instanceof Set,Zo=t=>typeof t=="object",Ze=t=>typeof t=="function",_n=t=>typeof t=="boolean";function h2(t){const e=+t;return Number.isInteger(e)&&String(e)===t}var Ft=t=>t.copy_||t.base_,Qo=t=>t.modified_?t.copy_:t.base_;function Gn(t,e){if(Ds(t))return new Map(t);if(Bs(t))return new Set(t);if(Fs(t))return Array[zs].slice.call(t);const r=Nd(t);if(e===!0||e==="class_only"&&!r){const i=ut.getOwnPropertyDescriptors(t);delete i[rt];let s=Reflect.ownKeys(i);for(let n=0;n<s.length;n++){const o=s[n],a=i[o];a[Pi]===!1&&(a[Pi]=!0,a[Wn]=!0),(a.get||a.set)&&(i[o]={[Wn]:!0,[Pi]:!0,[Ji]:a[Ji],[Kr]:t[o]})}return ut.create(hr(t),i)}else{const i=hr(t);if(i!==null&&r)return{...t};const s=ut.create(i);return ut.assign(s,t)}}function ta(t,e=!1){return Ns(t)||bt(t)||!St(t)||(li(t)>1&&ut.defineProperties(t,{set:bi,add:bi,clear:bi,delete:bi}),ut.freeze(t),e&&Is(t,(r,i)=>{ta(i,!0)},!1)),t}function p2(){Ct(2)}var bi={[Kr]:p2};function Ns(t){return t===null||!Zo(t)?!0:ut.isFrozen(t)}var Qi="MapSet",Jn="Patches",$l="ArrayMethods",Vd={};function De(t){const e=Vd[t];return e||Ct(0,t),e}var kl=t=>!!Vd[t],Yr,jd=()=>Yr,f2=(t,e)=>({drafts_:[],parent_:t,immer_:e,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:kl(Qi)?De(Qi):void 0,arrayMethodsPlugin_:kl($l)?De($l):void 0});function Sl(t,e){e&&(t.patchPlugin_=De(Jn),t.patches_=[],t.inversePatches_=[],t.patchListener_=e)}function Zn(t){Qn(t),t.drafts_.forEach(m2),t.drafts_=null}function Qn(t){t===Yr&&(Yr=t.parent_)}var Ll=t=>Yr=f2(Yr,t);function m2(t){const e=t[rt];e.type_===0||e.type_===1?e.revoke_():e.revoked_=!0}function Al(t,e){e.unfinalizedDrafts_=e.drafts_.length;const r=e.drafts_[0];if(t!==void 0&&t!==r){r[rt].modified_&&(Zn(e),Ct(4)),St(t)&&(t=El(e,t));const{patchPlugin_:s}=e;s&&s.generateReplacementPatches_(r[rt].base_,t,e)}else t=El(e,r);return g2(e,t,!0),Zn(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),t!==Bd?t:void 0}function El(t,e){if(Ns(e))return e;const r=e[rt];if(!r)return ts(e,t.handledSet_,t);if(!Vs(r,t))return e;if(!r.modified_)return r.base_;if(!r.finalized_){const{callbacks_:i}=r;if(i)for(;i.length>0;)i.pop()(t);qd(r,t)}return r.copy_}function g2(t,e,r=!1){!t.parent_&&t.immer_.autoFreeze_&&t.canAutoFreeze_&&ta(e,r)}function Ud(t){t.finalized_=!0,t.scope_.unfinalizedDrafts_--}var Vs=(t,e)=>t.scope_===e,v2=[];function Hd(t,e,r,i){const s=Ft(t),n=t.type_;if(i!==void 0&&Xn(s,i,n)===e){Zi(s,i,r,n);return}if(!t.draftLocations_){const a=t.draftLocations_=new Map;Is(s,(l,d)=>{if(bt(d)){const u=a.get(d)||[];u.push(l),a.set(d,u)}})}const o=t.draftLocations_.get(e)??v2;for(const a of o)Zi(s,a,r,n)}function w2(t,e,r){t.callbacks_.push(function(s){const n=e;if(!n||!Vs(n,s))return;s.mapSetPlugin_?.fixSetContents(n);const o=Qo(n);Hd(t,n.draft_??n,o,r),qd(n,s)})}function qd(t,e){if(t.modified_&&!t.finalized_&&(t.type_===3||t.type_===1&&t.allIndicesReassigned_||(t.assigned_?.size??0)>0)){const{patchPlugin_:i}=e;if(i){const s=i.getPath(t);s&&i.generatePatches_(t,s,e)}Ud(t)}}function y2(t,e,r){const{scope_:i}=t;if(bt(r)){const s=r[rt];Vs(s,i)&&s.callbacks_.push(function(){Mi(t);const o=Qo(s);Hd(t,r,o,e)})}else St(r)&&t.callbacks_.push(function(){const n=Ft(t);t.type_===3?n.has(r)&&ts(r,i.handledSet_,i):Xn(n,e,t.type_)===r&&i.drafts_.length>1&&(t.assigned_.get(e)??!1)===!0&&t.copy_&&ts(Xn(t.copy_,e,t.type_),i.handledSet_,i)})}function ts(t,e,r){return!r.immer_.autoFreeze_&&r.unfinalizedDrafts_<1||bt(t)||e.has(t)||!St(t)||Ns(t)||(e.add(t),Is(t,(i,s)=>{if(bt(s)){const n=s[rt];if(Vs(n,r)){const o=Qo(n);Zi(t,i,o,t.type_),Ud(n)}}else St(s)&&ts(s,e,r)})),t}function b2(t,e){const r=Fs(t),i={type_:r?1:0,scope_:e?e.scope_:jd(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:t,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0};let s=i,n=es;r&&(s=[i],n=Wr);const{revoke:o,proxy:a}=Proxy.revocable(s,n);return i.draft_=a,i.revoke_=o,[a,i]}var es={get(t,e){if(e===rt)return t;let r=t.scope_.arrayMethodsPlugin_;const i=t.type_===1&&typeof e=="string";if(i&&r?.isArrayOperationMethod(e))return r.createMethodInterceptor(t,e);const s=Ft(t);if(!Cl(s,e,t.type_))return _2(t,s,e);const n=s[e];if(t.finalized_||!St(n)||i&&t.operationMethod&&r?.isMutatingArrayMethod(t.operationMethod)&&h2(e))return n;if(n===xn(t.base_,e)){Mi(t);const o=t.type_===1?+e:e,a=eo(t.scope_,n,t,o);return t.copy_[o]=a}return n},has(t,e){return e in Ft(t)},ownKeys(t){return Reflect.ownKeys(Ft(t))},set(t,e,r){const i=Kd(Ft(t),e);if(i?.set)return i.set.call(t.draft_,r),!0;if(!t.modified_){const s=xn(Ft(t),e),n=s?.[rt];if(n&&n.base_===r)return t.copy_[e]=r,t.assigned_.set(e,!1),!0;if(u2(r,s)&&(r!==void 0||Cl(t.base_,e,t.type_)))return!0;Mi(t),to(t)}return t.copy_[e]===r&&(r!==void 0||e in t.copy_)||Number.isNaN(r)&&Number.isNaN(t.copy_[e])||(t.copy_[e]=r,t.assigned_.set(e,!0),y2(t,e,r)),!0},deleteProperty(t,e){return Mi(t),xn(t.base_,e)!==void 0||e in t.base_?(t.assigned_.set(e,!1),to(t)):t.assigned_.delete(e),t.copy_&&delete t.copy_[e],!0},getOwnPropertyDescriptor(t,e){const r=Ft(t),i=Reflect.getOwnPropertyDescriptor(r,e);return i&&{[Pi]:!0,[Wn]:t.type_!==1||e!=="length",[Ji]:i[Ji],[Kr]:r[e]}},defineProperty(){Ct(11)},getPrototypeOf(t){return hr(t.base_)},setPrototypeOf(){Ct(12)}},Wr={};for(let t in es){let e=es[t];Wr[t]=function(){const r=arguments;return r[0]=r[0][0],e.apply(this,r)}}Wr.deleteProperty=function(t,e){return Wr.set.call(this,t,e,void 0)};Wr.set=function(t,e,r){return es.set.call(this,t[0],e,r,t[0])};function xn(t,e){const r=t[rt];return(r?Ft(r):t)[e]}function _2(t,e,r){const i=Kd(e,r);return i?Kr in i?i[Kr]:i.get?.call(t.draft_):void 0}function Kd(t,e){if(!(e in t))return;let r=hr(t);for(;r;){const i=Object.getOwnPropertyDescriptor(r,e);if(i)return i;r=hr(r)}}function to(t){t.modified_||(t.modified_=!0,t.parent_&&to(t.parent_))}function Mi(t){t.copy_||(t.assigned_=new Map,t.copy_=Gn(t.base_,t.scope_.immer_.useStrictShallowCopy_))}var x2=class{constructor(t){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,r,i)=>{if(Ze(e)&&!Ze(r)){const n=r;r=e;const o=this;return function(l=n,...d){return o.produce(l,u=>r.call(this,u,...d))}}Ze(r)||Ct(6),i!==void 0&&!Ze(i)&&Ct(7);let s;if(St(e)){const n=Ll(this),o=eo(n,e,void 0);let a=!0;try{s=r(o),a=!1}finally{a?Zn(n):Qn(n)}return Sl(n,i),Al(s,n)}else if(!e||!Zo(e)){if(s=r(e),s===void 0&&(s=e),s===Bd&&(s=void 0),this.autoFreeze_&&ta(s,!0),i){const n=[],o=[];De(Jn).generateReplacementPatches_(e,s,{patches_:n,inversePatches_:o}),i(n,o)}return s}else Ct(1,e)},this.produceWithPatches=(e,r)=>{if(Ze(e))return(o,...a)=>this.produceWithPatches(o,l=>e(l,...a));let i,s;return[this.produce(e,r,(o,a)=>{i=o,s=a}),i,s]},_n(t?.autoFreeze)&&this.setAutoFreeze(t.autoFreeze),_n(t?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(t.useStrictShallowCopy),_n(t?.useStrictIteration)&&this.setUseStrictIteration(t.useStrictIteration)}createDraft(t){St(t)||Ct(8),bt(t)&&(t=ea(t));const e=Ll(this),r=eo(e,t,void 0);return r[rt].isManual_=!0,Qn(e),r}finishDraft(t,e){const r=t&&t[rt];(!r||!r.isManual_)&&Ct(9);const{scope_:i}=r;return Sl(i,e),Al(void 0,i)}setAutoFreeze(t){this.autoFreeze_=t}setUseStrictShallowCopy(t){this.useStrictShallowCopy_=t}setUseStrictIteration(t){this.useStrictIteration_=t}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(t,e){let r;for(r=e.length-1;r>=0;r--){const s=e[r];if(s.path.length===0&&s.op==="replace"){t=s.value;break}}r>-1&&(e=e.slice(r+1));const i=De(Jn).applyPatches_;return bt(t)?i(t,e):this.produce(t,s=>i(s,e))}};function eo(t,e,r,i){const[s,n]=Ds(e)?De(Qi).proxyMap_(e,r):Bs(e)?De(Qi).proxySet_(e,r):b2(e,r);return(r?.scope_??jd()).drafts_.push(s),n.callbacks_=r?.callbacks_??[],n.key_=i,r&&i!==void 0?w2(r,n,i):n.callbacks_.push(function(l){l.mapSetPlugin_?.fixSetContents(n);const{patchPlugin_:d}=l;n.modified_&&d&&d.generatePatches_(n,[],l)}),s}function ea(t){return bt(t)||Ct(10,t),Yd(t)}function Yd(t){if(!St(t)||Ns(t))return t;const e=t[rt];let r,i=!0;if(e){if(!e.modified_)return e.base_;e.finalized_=!0,r=Gn(t,e.scope_.immer_.useStrictShallowCopy_),i=e.scope_.immer_.shouldUseStrictIteration()}else r=Gn(t,!0);return Is(r,(s,n)=>{Zi(r,s,Yd(n))},i),e&&(e.finalized_=!1),r}var C2=new x2,ra=C2.produce;function $2(t,e=`expected a function, instead received ${typeof t}`){if(typeof t!="function")throw new TypeError(e)}function k2(t,e=`expected an object, instead received ${typeof t}`){if(typeof t!="object")throw new TypeError(e)}function S2(t,e="expected all items to be functions, instead received the following types: "){if(!t.every(r=>typeof r=="function")){const r=t.map(i=>typeof i=="function"?`function ${i.name||"unnamed"}()`:typeof i).join(", ");throw new TypeError(`${e}[${r}]`)}}var Tl=t=>Array.isArray(t)?t:[t];function L2(t){const e=Array.isArray(t[0])?t[0]:t;return S2(e,"createSelector expects all input-selectors to be functions, but received the following types: "),e}function A2(t,e){const r=[],{length:i}=t;for(let s=0;s<i;s++)r.push(t[s].apply(null,e));return r}var E2=class{constructor(t){this.value=t}deref(){return this.value}},T2=typeof WeakRef<"u"?WeakRef:E2,R2=0,Rl=1;function _i(){return{s:R2,v:void 0,o:null,p:null}}function ia(t,e={}){let r=_i();const{resultEqualityCheck:i}=e;let s,n=0;function o(){let a=r;const{length:l}=arguments;for(let p=0,v=l;p<v;p++){const m=arguments[p];if(typeof m=="function"||typeof m=="object"&&m!==null){let g=a.o;g===null&&(a.o=g=new WeakMap);const y=g.get(m);y===void 0?(a=_i(),g.set(m,a)):a=y}else{let g=a.p;g===null&&(a.p=g=new Map);const y=g.get(m);y===void 0?(a=_i(),g.set(m,a)):a=y}}const d=a;let u;if(a.s===Rl)u=a.v;else if(u=t.apply(null,arguments),n++,i){const p=s?.deref?.()??s;p!=null&&i(p,u)&&(u=p,n!==0&&n--),s=typeof u=="object"&&u!==null||typeof u=="function"?new T2(u):u}return d.s=Rl,d.v=u,u}return o.clearCache=()=>{r=_i(),o.resetResultsCount()},o.resultsCount=()=>n,o.resetResultsCount=()=>{n=0},o}function Wd(t,...e){const r=typeof t=="function"?{memoize:t,memoizeOptions:e}:t,i=(...s)=>{let n=0,o=0,a,l={},d=s.pop();typeof d=="object"&&(l=d,d=s.pop()),$2(d,`createSelector expects an output function after the inputs, but received: [${typeof d}]`);const u={...r,...l},{memoize:p,memoizeOptions:v=[],argsMemoize:m=ia,argsMemoizeOptions:g=[]}=u,y=Tl(v),b=Tl(g),_=L2(s),S=p(function(){return n++,d.apply(null,arguments)},...y),x=m(function(){o++;const L=A2(_,arguments);return a=S.apply(null,L),a},...b);return Object.assign(x,{resultFunc:d,memoizedResultFunc:S,dependencies:_,dependencyRecomputations:()=>o,resetDependencyRecomputations:()=>{o=0},lastResult:()=>a,recomputations:()=>n,resetRecomputations:()=>{n=0},memoize:p,argsMemoize:m})};return Object.assign(i,{withTypes:()=>i}),i}var Y=Wd(ia),P2=Object.assign((t,e=Y)=>{k2(t,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof t}`);const r=Object.keys(t),i=r.map(n=>t[n]);return e(i,(...n)=>n.reduce((o,a,l)=>(o[r[l]]=a,o),{}))},{withTypes:()=>P2});function Xd(t){return({dispatch:r,getState:i})=>s=>n=>typeof n=="function"?n(r,i,t):s(n)}var M2=Xd(),O2=Xd,z2=(...t)=>{const e=Wd(...t),r=Object.assign((...i)=>{const s=e(...i),n=(o,...a)=>s(bt(o)?ea(o):o,...a);return Object.assign(n,s),n},{withTypes:()=>r});return r},I2=z2(ia),F2=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Xi:Xi.apply(null,arguments)},D2=t=>t&&typeof t.match=="function";function Vt(t,e){function r(...i){if(e){let s=e(...i);if(!s)throw new Error(ht(0));return{type:t,payload:s.payload,..."meta"in s&&{meta:s.meta},..."error"in s&&{error:s.error}}}return{type:t,payload:i[0]}}return r.toString=()=>`${t}`,r.type=t,r.match=i=>Jo(i)&&i.type===t,r}function B2(t){return Jo(t)&&Object.keys(t).every(N2)}function N2(t){return["type","payload","error","meta"].indexOf(t)>-1}var Gd=class Dr extends Array{constructor(...e){super(...e),Object.setPrototypeOf(this,Dr.prototype)}static get[Symbol.species](){return Dr}concat(...e){return super.concat.apply(this,e)}prepend(...e){return e.length===1&&Array.isArray(e[0])?new Dr(...e[0].concat(this)):new Dr(...e.concat(this))}};function Pl(t){return St(t)?ra(t,()=>{}):t}function xi(t,e,r){return t.has(e)?t.get(e):t.set(e,r(e)).get(e)}function V2(t){return typeof t=="boolean"}var j2=()=>function(e){const{thunk:r=!0,immutableCheck:i=!0,serializableCheck:s=!0,actionCreatorCheck:n=!0}=e??{};let o=new Gd;return r&&(V2(r)?o.push(M2):o.push(O2(r.extraArgument))),o},U2="RTK_autoBatch",Ml=t=>e=>{setTimeout(e,t)},H2=(t={type:"raf"})=>e=>(...r)=>{const i=e(...r);let s=!0,n=!1,o=!1;const a=new Set,l=t.type==="tick"?queueMicrotask:t.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:Ml(10):t.type==="callback"?t.queueNotification:Ml(t.timeout),d=()=>{o=!1,n&&(n=!1,a.forEach(u=>u()))};return Object.assign({},i,{subscribe(u){const p=()=>s&&u(),v=i.subscribe(p);return a.add(u),()=>{v(),a.delete(u)}},dispatch(u){try{return s=!u?.meta?.[U2],n=!s,n&&(o||(o=!0,l(d))),i.dispatch(u)}finally{s=!0}}})},q2=t=>function(r){const{autoBatch:i=!0}=r??{};let s=new Gd(t);return i&&s.push(H2(typeof i=="object"?i:void 0)),s};function K2(t){const e=j2(),{reducer:r=void 0,middleware:i,devTools:s=!0,preloadedState:n=void 0,enhancers:o=void 0}=t||{};let a;if(typeof r=="function")a=r;else if(Go(r))a=l2(r);else throw new Error(ht(1));let l;typeof i=="function"?l=i(e):l=e();let d=Xi;s&&(d=F2({trace:!1,...typeof s=="object"&&s}));const u=c2(...l),p=q2(u);let v=typeof o=="function"?o(p):p();const m=d(...v);return Dd(a,n,m)}function Jd(t){const e={},r=[];let i;const s={addCase(n,o){const a=typeof n=="string"?n:n.type;if(!a)throw new Error(ht(28));if(a in e)throw new Error(ht(29));return e[a]=o,s},addAsyncThunk(n,o){return o.pending&&(e[n.pending.type]=o.pending),o.rejected&&(e[n.rejected.type]=o.rejected),o.fulfilled&&(e[n.fulfilled.type]=o.fulfilled),o.settled&&r.push({matcher:n.settled,reducer:o.settled}),s},addMatcher(n,o){return r.push({matcher:n,reducer:o}),s},addDefaultCase(n){return i=n,s}};return t(s),[e,r,i]}function Y2(t){return typeof t=="function"}function W2(t,e){let[r,i,s]=Jd(e),n;if(Y2(t))n=()=>Pl(t());else{const a=Pl(t);n=()=>a}function o(a=n(),l){let d=[r[l.type],...i.filter(({matcher:u})=>u(l)).map(({reducer:u})=>u)];return d.filter(u=>!!u).length===0&&(d=[s]),d.reduce((u,p)=>{if(p)if(bt(u)){const m=p(u,l);return m===void 0?u:m}else{if(St(u))return ra(u,v=>p(v,l));{const v=p(u,l);if(v===void 0){if(u===null)return u;throw Error("A case reducer on a non-draftable value must not return undefined")}return v}}return u},a)}return o.getInitialState=n,o}var X2=(t,e)=>D2(t)?t.match(e):t(e);function gt(...t){return e=>t.some(r=>X2(r,e))}var G2="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",js=(t=21)=>{let e="",r=t;for(;r--;)e+=G2[Math.random()*64|0];return e},J2=["name","message","stack","code"],Cn=class{constructor(t,e){this.payload=t,this.meta=e}_type},Ol=class{constructor(t,e){this.payload=t,this.meta=e}_type},Z2=t=>{if(typeof t=="object"&&t!==null){const e={};for(const r of J2)typeof t[r]=="string"&&(e[r]=t[r]);return e}return{message:String(t)}},zl="External signal was aborted",j=(()=>{function t(e,r,i){const s=Vt(e+"/fulfilled",(l,d,u,p)=>({payload:l,meta:{...p||{},arg:u,requestId:d,requestStatus:"fulfilled"}})),n=Vt(e+"/pending",(l,d,u)=>({payload:void 0,meta:{...u||{},arg:d,requestId:l,requestStatus:"pending"}})),o=Vt(e+"/rejected",(l,d,u,p,v)=>({payload:p,error:(i&&i.serializeError||Z2)(l||"Rejected"),meta:{...v||{},arg:u,requestId:d,rejectedWithValue:!!p,requestStatus:"rejected",aborted:l?.name==="AbortError",condition:l?.name==="ConditionError"}}));function a(l,{signal:d}={}){return(u,p,v)=>{const m=i?.idGenerator?i.idGenerator(l):js(),g=new AbortController;let y,b;function _(x){b=x,g.abort()}d&&(d.aborted?_(zl):d.addEventListener("abort",()=>_(zl),{once:!0}));const S=(async function(){let x;try{let L=i?.condition?.(l,{getState:p,extra:v});if(t0(L)&&(L=await L),L===!1||g.signal.aborted)throw{name:"ConditionError",message:"Aborted due to condition callback returning false."};const T=new Promise((A,M)=>{y=()=>{M({name:"AbortError",message:b||"Aborted"})},g.signal.addEventListener("abort",y,{once:!0})});u(n(m,l,i?.getPendingMeta?.({requestId:m,arg:l},{getState:p,extra:v}))),x=await Promise.race([T,Promise.resolve(r(l,{dispatch:u,getState:p,extra:v,requestId:m,signal:g.signal,abort:_,rejectWithValue:(A,M)=>new Cn(A,M),fulfillWithValue:(A,M)=>new Ol(A,M)})).then(A=>{if(A instanceof Cn)throw A;return A instanceof Ol?s(A.payload,m,l,A.meta):s(A,m,l)})])}catch(L){x=L instanceof Cn?o(null,m,l,L.payload,L.meta):o(L,m,l)}finally{y&&g.signal.removeEventListener("abort",y)}return i&&!i.dispatchConditionRejection&&o.match(x)&&x.meta.condition||u(x),x})();return Object.assign(S,{abort:_,requestId:m,arg:l,unwrap(){return S.then(Q2)}})}}return Object.assign(a,{pending:n,rejected:o,fulfilled:s,settled:gt(o,s),typePrefix:e})}return t.withTypes=()=>t,t})();function Q2(t){if(t.meta&&t.meta.rejectedWithValue)throw t.payload;if(t.error)throw t.error;return t.payload}function t0(t){return t!==null&&typeof t=="object"&&typeof t.then=="function"}var e0=Symbol.for("rtk-slice-createasyncthunk");function r0(t,e){return`${t}/${e}`}function i0({creators:t}={}){const e=t?.asyncThunk?.[e0];return function(i){const{name:s,reducerPath:n=s}=i;if(!s)throw new Error(ht(11));const o=(typeof i.reducers=="function"?i.reducers(n0()):i.reducers)||{},a=Object.keys(o),l={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},d={addCase(x,k){const L=typeof x=="string"?x:x.type;if(!L)throw new Error(ht(12));if(L in l.sliceCaseReducersByType)throw new Error(ht(13));return l.sliceCaseReducersByType[L]=k,d},addMatcher(x,k){return l.sliceMatchers.push({matcher:x,reducer:k}),d},exposeAction(x,k){return l.actionCreators[x]=k,d},exposeCaseReducer(x,k){return l.sliceCaseReducersByName[x]=k,d}};a.forEach(x=>{const k=o[x],L={reducerName:x,type:r0(s,x),createNotation:typeof i.reducers=="function"};a0(k)?c0(L,k,d,e):o0(L,k,d)});function u(){const[x={},k=[],L=void 0]=typeof i.extraReducers=="function"?Jd(i.extraReducers):[i.extraReducers],T={...x,...l.sliceCaseReducersByType};return W2(i.initialState,A=>{for(let M in T)A.addCase(M,T[M]);for(let M of l.sliceMatchers)A.addMatcher(M.matcher,M.reducer);for(let M of k)A.addMatcher(M.matcher,M.reducer);L&&A.addDefaultCase(L)})}const p=x=>x,v=new Map,m=new WeakMap;let g;function y(x,k){return g||(g=u()),g(x,k)}function b(){return g||(g=u()),g.getInitialState()}function _(x,k=!1){function L(A){let M=A[x];return typeof M>"u"&&k&&(M=xi(m,L,b)),M}function T(A=p){const M=xi(v,k,()=>new WeakMap);return xi(M,A,()=>{const tt={};for(const[W,ct]of Object.entries(i.selectors??{}))tt[W]=s0(ct,A,()=>xi(m,A,b),k);return tt})}return{reducerPath:x,getSelectors:T,get selectors(){return T(L)},selectSlice:L}}const S={name:s,reducer:y,actions:l.actionCreators,caseReducers:l.sliceCaseReducersByName,getInitialState:b,..._(n),injectInto(x,{reducerPath:k,...L}={}){const T=k??n;return x.inject({reducerPath:T,reducer:y},L),{...S,..._(T,!0)}}};return S}}function s0(t,e,r,i){function s(n,...o){let a=e(n);return typeof a>"u"&&i&&(a=r()),t(a,...o)}return s.unwrapped=t,s}var At=i0();function n0(){function t(e,r){return{_reducerDefinitionType:"asyncThunk",payloadCreator:e,...r}}return t.withTypes=()=>t,{reducer(e){return Object.assign({[e.name](...r){return e(...r)}}[e.name],{_reducerDefinitionType:"reducer"})},preparedReducer(e,r){return{_reducerDefinitionType:"reducerWithPrepare",prepare:e,reducer:r}},asyncThunk:t}}function o0({type:t,reducerName:e,createNotation:r},i,s){let n,o;if("reducer"in i){if(r&&!l0(i))throw new Error(ht(17));n=i.reducer,o=i.prepare}else n=i;s.addCase(t,n).exposeCaseReducer(e,n).exposeAction(e,o?Vt(t,o):Vt(t))}function a0(t){return t._reducerDefinitionType==="asyncThunk"}function l0(t){return t._reducerDefinitionType==="reducerWithPrepare"}function c0({type:t,reducerName:e},r,i,s){if(!s)throw new Error(ht(18));const{payloadCreator:n,fulfilled:o,pending:a,rejected:l,settled:d,options:u}=r,p=s(t,n,u);i.exposeAction(e,p),o&&i.addCase(p.fulfilled,o),a&&i.addCase(p.pending,a),l&&i.addCase(p.rejected,l),d&&i.addMatcher(p.settled,d),i.exposeCaseReducer(e,{fulfilled:o||Ci,pending:a||Ci,rejected:l||Ci,settled:d||Ci})}function Ci(){}function d0(){return{ids:[],entities:{}}}function u0(t){function e(r={},i){const s=Object.assign(d0(),r);return i?t.setAll(s,i):s}return{getInitialState:e}}function h0(){function t(e,r={}){const{createSelector:i=I2}=r,s=p=>p.ids,n=p=>p.entities,o=i(s,n,(p,v)=>p.map(m=>v[m])),a=(p,v)=>v,l=(p,v)=>p[v],d=i(s,p=>p.length);if(!e)return{selectIds:s,selectEntities:n,selectAll:o,selectTotal:d,selectById:i(n,a,l)};const u=i(e,n);return{selectIds:i(e,s),selectEntities:u,selectAll:i(e,o),selectTotal:i(e,d),selectById:i(u,a,l)}}return{getSelectors:t}}var p0=bt;function f0(t){const e=X((r,i)=>t(i));return function(i){return e(i,void 0)}}function X(t){return function(r,i){function s(o){return B2(o)}const n=o=>{s(i)?t(i.payload,o):t(i,o)};return p0(r)?(n(r),r):ra(r,n)}}function tr(t,e){return e(t)}function ie(t){return Array.isArray(t)||(t=Object.values(t)),t}function Oi(t){return bt(t)?ea(t):t}function Zd(t,e,r){t=ie(t);const i=Oi(r.ids),s=new Set(i),n=[],o=new Set([]),a=[];for(const l of t){const d=tr(l,e);s.has(d)||o.has(d)?a.push({id:d,changes:l}):(o.add(d),n.push(l))}return[n,a,i]}function Qd(t){function e(g,y){const b=tr(g,t);b in y.entities||(y.ids.push(b),y.entities[b]=g)}function r(g,y){g=ie(g);for(const b of g)e(b,y)}function i(g,y){const b=tr(g,t);b in y.entities||y.ids.push(b),y.entities[b]=g}function s(g,y){g=ie(g);for(const b of g)i(b,y)}function n(g,y){g=ie(g),y.ids=[],y.entities={},r(g,y)}function o(g,y){return a([g],y)}function a(g,y){let b=!1;g.forEach(_=>{_ in y.entities&&(delete y.entities[_],b=!0)}),b&&(y.ids=y.ids.filter(_=>_ in y.entities))}function l(g){Object.assign(g,{ids:[],entities:{}})}function d(g,y,b){const _=b.entities[y.id];if(_===void 0)return!1;const S=Object.assign({},_,y.changes),x=tr(S,t),k=x!==y.id;return k&&(g[y.id]=x,delete b.entities[y.id]),b.entities[x]=S,k}function u(g,y){return p([g],y)}function p(g,y){const b={},_={};g.forEach(x=>{x.id in y.entities&&(_[x.id]={id:x.id,changes:{..._[x.id]?.changes,...x.changes}})}),g=Object.values(_),g.length>0&&g.filter(k=>d(b,k,y)).length>0&&(y.ids=Object.values(y.entities).map(k=>tr(k,t)))}function v(g,y){return m([g],y)}function m(g,y){const[b,_]=Zd(g,t,y);r(b,y),p(_,y)}return{removeAll:f0(l),addOne:X(e),addMany:X(r),setOne:X(i),setMany:X(s),setAll:X(n),updateOne:X(u),updateMany:X(p),upsertOne:X(v),upsertMany:X(m),removeOne:X(o),removeMany:X(a)}}function m0(t,e,r){let i=0,s=t.length;for(;i<s;){let n=i+s>>>1;const o=t[n];r(e,o)>=0?i=n+1:s=n}return i}function g0(t,e,r){const i=m0(t,e,r);return t.splice(i,0,e),t}function v0(t,e){const{removeOne:r,removeMany:i,removeAll:s}=Qd(t);function n(b,_){return o([b],_)}function o(b,_,S){b=ie(b);const x=new Set(S??Oi(_.ids)),k=new Set,L=b.filter(T=>{const A=tr(T,t),M=!k.has(A);return M&&k.add(A),!x.has(A)&&M});L.length!==0&&y(_,L)}function a(b,_){return l([b],_)}function l(b,_){let S={};if(b=ie(b),b.length!==0){for(const x of b){const k=t(x);S[k]=x,delete _.entities[k]}b=ie(S),y(_,b)}}function d(b,_){b=ie(b),_.entities={},_.ids=[],o(b,_,[])}function u(b,_){return p([b],_)}function p(b,_){let S=!1,x=!1;for(let k of b){const L=_.entities[k.id];if(!L)continue;S=!0,Object.assign(L,k.changes);const T=t(L);if(k.id!==T){x=!0,delete _.entities[k.id];const A=_.ids.indexOf(k.id);_.ids[A]=T,_.entities[T]=L}}S&&y(_,[],S,x)}function v(b,_){return m([b],_)}function m(b,_){const[S,x,k]=Zd(b,t,_);S.length&&o(S,_,k),x.length&&p(x,_)}function g(b,_){if(b.length!==_.length)return!1;for(let S=0;S<b.length;S++)if(b[S]!==_[S])return!1;return!0}const y=(b,_,S,x)=>{const k=Oi(b.entities),L=Oi(b.ids),T=b.entities;let A=L;x&&(A=new Set(L));let M=[];for(const ct of A){const Zt=k[ct];Zt&&M.push(Zt)}const tt=M.length===0;for(const ct of _)T[t(ct)]=ct,tt||g0(M,ct,e);tt?M=_.slice().sort(e):S&&M.sort(e);const W=M.map(t);g(L,W)||(b.ids=W)};return{removeOne:r,removeMany:i,removeAll:s,addOne:X(n),updateOne:X(u),upsertOne:X(v),setOne:X(a),setMany:X(l),setAll:X(d),addMany:X(o),updateMany:X(p),upsertMany:X(m)}}function w0(t={}){const{selectId:e,sortComparer:r}={sortComparer:!1,selectId:o=>o.id,...t},i=r?v0(e,r):Qd(e),s=u0(i),n=h0();return{selectId:e,sortComparer:r,...s,...n,...i}}var y0="task",tu="listener",eu="completed",sa="cancelled",b0=`task-${sa}`,_0=`task-${eu}`,ro=`${tu}-${sa}`,x0=`${tu}-${eu}`,Us=class{constructor(t){this.code=t,this.message=`${y0} ${sa} (reason: ${t})`}name="TaskAbortError";message},na=(t,e)=>{if(typeof t!="function")throw new TypeError(ht(32))},rs=()=>{},ru=(t,e=rs)=>(t.catch(e),t),iu=(t,e)=>(t.addEventListener("abort",e,{once:!0}),()=>t.removeEventListener("abort",e)),Te=t=>{if(t.aborted)throw new Us(t.reason)};function su(t,e){let r=rs;return new Promise((i,s)=>{const n=()=>s(new Us(t.reason));if(t.aborted){n();return}r=iu(t,n),e.finally(()=>r()).then(i,s)}).finally(()=>{r=rs})}var C0=async(t,e)=>{try{return await Promise.resolve(),{status:"ok",value:await t()}}catch(r){return{status:r instanceof Us?"cancelled":"rejected",error:r}}finally{e?.()}},is=t=>e=>ru(su(t,e).then(r=>(Te(t),r))),nu=t=>{const e=is(t);return r=>e(new Promise(i=>setTimeout(i,r)))},{assign:ir}=Object,Il={},Hs="listenerMiddleware",$0=(t,e)=>{const r=i=>iu(t,()=>i.abort(t.reason));return(i,s)=>{na(i);const n=new AbortController;r(n);const o=C0(async()=>{Te(t),Te(n.signal);const a=await i({pause:is(n.signal),delay:nu(n.signal),signal:n.signal});return Te(n.signal),a},()=>n.abort(_0));return s?.autoJoin&&e.push(o.catch(rs)),{result:is(t)(o),cancel(){n.abort(b0)}}}},k0=(t,e)=>{const r=async(i,s)=>{Te(e);let n=()=>{};const a=[new Promise((l,d)=>{let u=t({predicate:i,effect:(p,v)=>{v.unsubscribe(),l([p,v.getState(),v.getOriginalState()])}});n=()=>{u(),d()}})];s!=null&&a.push(new Promise(l=>setTimeout(l,s,null)));try{const l=await su(e,Promise.race(a));return Te(e),l}finally{n()}};return(i,s)=>ru(r(i,s))},ou=t=>{let{type:e,actionCreator:r,matcher:i,predicate:s,effect:n}=t;if(e)s=Vt(e).match;else if(r)e=r.type,s=r.match;else if(i)s=i;else if(!s)throw new Error(ht(21));return na(n),{predicate:s,type:e,effect:n}},au=ir(t=>{const{type:e,predicate:r,effect:i}=ou(t);return{id:js(),effect:i,type:e,predicate:r,pending:new Set,unsubscribe:()=>{throw new Error(ht(22))}}},{withTypes:()=>au}),Fl=(t,e)=>{const{type:r,effect:i,predicate:s}=ou(e);return Array.from(t.values()).find(n=>(typeof r=="string"?n.type===r:n.predicate===s)&&n.effect===i)},io=t=>{t.pending.forEach(e=>{e.abort(ro)})},S0=(t,e)=>()=>{for(const r of e.keys())io(r);t.clear()},Dl=(t,e,r)=>{try{t(e,r)}catch(i){setTimeout(()=>{throw i},0)}},lu=ir(Vt(`${Hs}/add`),{withTypes:()=>lu}),L0=Vt(`${Hs}/removeAll`),cu=ir(Vt(`${Hs}/remove`),{withTypes:()=>cu}),A0=(...t)=>{console.error(`${Hs}/error`,...t)},E0=(t={})=>{const e=new Map,r=new Map,i=m=>{const g=r.get(m)??0;r.set(m,g+1)},s=m=>{const g=r.get(m)??1;g===1?r.delete(m):r.set(m,g-1)},{extra:n,onError:o=A0}=t;na(o);const a=m=>(m.unsubscribe=()=>e.delete(m.id),e.set(m.id,m),g=>{m.unsubscribe(),g?.cancelActive&&io(m)}),l=m=>{const g=Fl(e,m)??au(m);return a(g)};ir(l,{withTypes:()=>l});const d=m=>{const g=Fl(e,m);return g&&(g.unsubscribe(),m.cancelActive&&io(g)),!!g};ir(d,{withTypes:()=>d});const u=async(m,g,y,b)=>{const _=new AbortController,S=k0(l,_.signal),x=[];try{m.pending.add(_),i(m),await Promise.resolve(m.effect(g,ir({},y,{getOriginalState:b,condition:(k,L)=>S(k,L).then(Boolean),take:S,delay:nu(_.signal),pause:is(_.signal),extra:n,signal:_.signal,fork:$0(_.signal,x),unsubscribe:m.unsubscribe,subscribe:()=>{e.set(m.id,m)},cancelActiveListeners:()=>{m.pending.forEach((k,L,T)=>{k!==_&&(k.abort(ro),T.delete(k))})},cancel:()=>{_.abort(ro),m.pending.delete(_)},throwIfCancelled:()=>{Te(_.signal)}})))}catch(k){k instanceof Us||Dl(o,k,{raisedBy:"effect"})}finally{await Promise.all(x),_.abort(x0),s(m),m.pending.delete(_)}},p=S0(e,r);return{middleware:m=>g=>y=>{if(!Jo(y))return g(y);if(lu.match(y))return l(y.payload);if(L0.match(y)){p();return}if(cu.match(y))return d(y.payload);let b=m.getState();const _=()=>{if(b===Il)throw new Error(ht(23));return b};let S;try{if(S=g(y),e.size>0){const x=m.getState(),k=Array.from(e.values());for(const L of k){let T=!1;try{T=L.predicate(y,x,b)}catch(A){T=!1,Dl(o,A,{raisedBy:"predicate"})}T&&u(L,y,m,_)}}}finally{b=Il}return S},startListening:l,stopListening:d,clearListeners:p}};function ht(t){return`Minified Redux Toolkit error #${t}; visit https://redux-toolkit.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}class U extends Error{constructor(e,r,i){super(r,i),this.name="ProviderError",this.code=e}}function sr(t,e){return t instanceof U&&(e===void 0||t.code===e)}function Bl(t,e,r){console[t](`[musicon] ${e}`,...r?[r]:[])}const q={warn(t,e){Bl("warn",t,e)},error(t,e){Bl("error",t,e)}};async function du(t,e,r){const i=r-e;if(i<=0)return await t.body?.cancel(),new Uint8Array;if(t.status===206){const l=new Uint8Array(await t.arrayBuffer());return l.length>i?l.subarray(0,i):l}const s=t.body?.getReader();if(!s)return new Uint8Array(await t.arrayBuffer()).slice(e,r);const n=new Uint8Array(i);let o=e,a=0;for(;a<i;){const{done:l,value:d}=await s.read();if(l)break;let u=d;if(o>0){const v=Math.min(o,u.length);o-=v,u=u.subarray(v)}const p=Math.min(u.length,i-a);n.set(u.subarray(0,p),a),a+=p}return await s.cancel(),a===i?n:n.subarray(0,a)}function uu(t){let e="";for(const r of t)e+=String.fromCharCode(r);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function hu(t){return uu(crypto.getRandomValues(new Uint8Array(t)))}function T0(){return hu(48)}async function R0(t){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return uu(new Uint8Array(e))}const P0="https://www.dropbox.com/oauth2/authorize",M0="https://api.dropboxapi.com/oauth2/token",so="ms.dropbox.pending-authorization";function O0(t){const e=new URLSearchParams({client_id:t.appKey,response_type:"code",code_challenge:t.codeChallenge,code_challenge_method:"S256",token_access_type:"offline",redirect_uri:t.redirectUri,state:t.state});return`${P0}?${e}`}async function z0(t,e){const r={verifier:T0(),state:hu(16)};return e.setItem(so,JSON.stringify(r)),O0({...t,codeChallenge:await R0(r.verifier),state:r.state})}async function I0(t,e,r,i,s){const n=D0(r),o=t.searchParams,a=o.get("error");if(a==="access_denied")throw new U("access-denied","The user declined access on the Dropbox consent page.");if(a)throw new U("token-exchange-failed",`Dropbox redirected back with error "${a}".`);if(!n||o.get("state")!==n.state)throw new U("state-mismatch","The callback state does not match an authorization started in this tab.");const l=o.get("code");if(!l)throw new U("missing-code","The Dropbox callback carried no authorization code.");const d=await pu(i,{code:l,grant_type:"authorization_code",code_verifier:n.verifier,client_id:e.appKey,redirect_uri:e.redirectUri});if(!d.ok)throw new U("token-exchange-failed",`The Dropbox code exchange failed with HTTP ${d.status}.`);const u=fu(await d.json());if(!u.refreshToken)throw new U("token-exchange-failed","Dropbox returned no refresh token; token_access_type=offline was not honoured.");return{accessToken:u.accessToken,accessTokenExpiresAt:s()+u.expiresInSeconds*1e3,refreshToken:u.refreshToken}}async function F0(t,e,r,i){const s=await pu(r,{grant_type:"refresh_token",refresh_token:t.refreshToken,client_id:e});if(!s.ok){const o=await s.json().catch(()=>{});throw(typeof o=="object"&&o!==null?o.error:void 0)==="invalid_grant"?new U("auth-revoked","Dropbox rejected the refresh token (revoked or expired)."):new U("unexpected",`The Dropbox token refresh failed with HTTP ${s.status}.`)}const n=fu(await s.json());return{accessToken:n.accessToken,accessTokenExpiresAt:i()+n.expiresInSeconds*1e3,refreshToken:n.refreshToken??t.refreshToken}}function D0(t){const e=t.getItem(so);if(t.removeItem(so),e!==null)try{const r=JSON.parse(e);if(typeof r=="object"&&r!==null){const{verifier:i,state:s}=r;if(typeof i=="string"&&typeof s=="string")return{verifier:i,state:s}}}catch{}}async function pu(t,e){try{return await t(M0,{method:"POST",body:new URLSearchParams(e)})}catch(r){throw new U("network","Could not reach the Dropbox token endpoint.",{cause:r})}}function fu(t){if(typeof t=="object"&&t!==null){const{access_token:e,expires_in:r,refresh_token:i}=t;if(typeof e=="string"&&typeof r=="number")return{accessToken:e,expiresInSeconds:r,refreshToken:typeof i=="string"?i:void 0}}throw new U("token-exchange-failed","The Dropbox token response is missing access_token or expires_in.")}const B0="https://api.dropboxapi.com/2/",N0="https://content.dropboxapi.com/2/",V0=300*1e3,j0=3,U0=1;class H0{constructor(e,r){this._appKey=e,this._deps=r}async rpc(e,r){const i=await this._authorized(e,s=>{const n={Authorization:`Bearer ${s}`},o={method:"POST",headers:n};return r!==void 0&&(n["Content-Type"]="application/json",o.body=JSON.stringify(r)),this._send(B0+e,o,e)});return K0(e,await i.text())}async downloadRange(e,r,i){const s=await this._authorized("files/download",n=>this._send(`${N0}files/download`,{method:"POST",headers:{Authorization:`Bearer ${n}`,"Dropbox-API-Arg":q0({path:e}),Range:`bytes=${r}-${i-1}`}},"files/download"));return du(s,r,i)}async _authorized(e,r){let i=await this._currentAccessToken(),s=!1,n=0;for(;;){const o=await r(i);if(o.ok)return o;const a=await Y0(o);if(o.status===401&&a.tag==="expired_access_token"&&!s){s=!0,i=(await this._refresh()).accessToken;continue}if(o.status===401&&a.tag==="missing_scope")throw new U("missing-scope",`Dropbox ${e} needs a permission this connection doesn't have (${a.summary}).`);if(o.status===401)throw new U("auth-revoked",`Dropbox rejected the access token on ${e} (${a.summary}).`);if(o.status===429){if(n>=j0)throw new U("rate-limited",`Dropbox kept rate-limiting ${e} after ${n} retries.`);n++,await this._deps.sleep(a.retryAfterSeconds*1e3);continue}throw new U("unexpected",`Dropbox ${e} failed with HTTP ${o.status}: ${a.summary}`)}}async _currentAccessToken(){const e=this._deps.tokenStore.load();if(!e)throw new U("auth-revoked","There is no stored Dropbox session.");return e.accessTokenExpiresAt-V0>this._deps.now()?e.accessToken:(await this._refresh()).accessToken}_refresh(){return this._refreshing??=this._refreshAndStore().finally(()=>{this._refreshing=void 0}),this._refreshing}async _refreshAndStore(){const e=this._deps.tokenStore.load();if(!e)throw new U("auth-revoked","There is no stored Dropbox session to refresh.");const r=await F0(e,this._appKey,this._deps.fetch,this._deps.now);return this._deps.tokenStore.save(r),r}async _send(e,r,i){try{return await this._deps.fetch(e,r)}catch(s){throw new U("network",`Could not reach Dropbox (${i}).`,{cause:s})}}}function q0(t){return JSON.stringify(t).replace(/[\u007f-\uffff]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}function K0(t,e){if(e)try{return JSON.parse(e)}catch(r){throw new U("unexpected",`Dropbox ${t} returned a body that isn't JSON.`,{cause:r})}}async function Y0(t){const e=Number(t.headers.get("Retry-After")),r=Number.isFinite(e)&&e>0?e:U0,i=await t.text().catch(()=>"");let s;try{s=JSON.parse(i)}catch{return{summary:i.slice(0,200)||t.statusText,retryAfterSeconds:r}}const n=typeof s=="object"&&s!==null?s:{},o=typeof n.error=="object"&&n.error!==null?n.error:{},a=typeof o[".tag"]=="string"?o[".tag"]:void 0,l=typeof o.retry_after=="number"&&o.retry_after>0?o.retry_after:r;return{tag:a,summary:typeof n.error_summary=="string"?n.error_summary:t.statusText,retryAfterSeconds:l}}const W0={path:"",recursive:!0,limit:2e3,include_non_downloadable_files:!1};function X0(t){return t.toLowerCase().endsWith(".mp3")}function Nl(t){return t.startsWith("/")?t.slice(1):t}function Vl(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new U("unexpected","files/list_folder returned no entries, cursor or has_more.");const r=[];for(const i of e.entries){if(typeof i!="object"||i===null)continue;const s=i;s[".tag"]==="file"&&(typeof s.name!="string"||!X0(s.name)||typeof s.id!="string"||typeof s.path_display!="string"||typeof s.path_lower!="string"||typeof s.size!="number"||typeof s.rev!="string"||typeof s.server_modified!="string"||r.push({id:s.id,path:Nl(s.path_display),pathKey:Nl(s.path_lower),name:s.name,size:s.size,rev:s.rev,modified:s.server_modified}))}return{files:r,cursor:e.cursor,hasMore:e.has_more}}const $i="ms.dropbox.tokens";function G0(t){if(typeof t!="object"||t===null)return!1;const e=t;return typeof e.accessToken=="string"&&typeof e.accessTokenExpiresAt=="number"&&typeof e.refreshToken=="string"}function J0(t){return{load(){const e=t.getItem($i);if(e!==null){try{const r=JSON.parse(e);if(G0(r))return r}catch{}t.removeItem($i)}},save(e){t.setItem($i,JSON.stringify(e))},clear(){t.removeItem($i)}}}const Z0=14400*1e3;function Q0(){return{tokenStorage:localStorage,pendingStorage:sessionStorage,fetch:(t,e)=>fetch(t,e),now:()=>Date.now(),sleep:t=>new Promise(e=>setTimeout(e,t)),redirect:t=>window.location.assign(t)}}class t1{constructor(e,r=Q0()){this.id="dropbox",this.label="Dropbox",this._config=e,this._deps=r,this._tokens=J0(r.tokenStorage),this._client=new H0(e.appKey,{tokenStore:this._tokens,fetch:r.fetch,now:r.now,sleep:r.sleep})}async beginConnect(){this._deps.redirect(await z0(this._config,this._deps.pendingStorage))}async completeConnect(e){const r=await I0(e,this._config,this._deps.pendingStorage,this._deps.fetch,this._deps.now);this._tokens.save(r);try{return await this._currentAccount()}catch(i){throw this._tokens.clear(),i}}async restore(){if(this._tokens.load())try{return await this._currentAccount()}catch(e){if(!sr(e,"auth-revoked"))throw e;this._tokens.clear();return}}async disconnect(){if(this._tokens.load())try{await this._client.rpc("auth/token/revoke")}catch(e){q.warn("Dropbox token revoke failed; forgetting the session locally anyway.",{code:sr(e)?e.code:"unknown"})}finally{this._tokens.clear()}}async listAudioFiles(e){let r=Vl(await this._client.rpc("files/list_folder",W0));for(e(r.files);r.hasMore;)r=Vl(await this._client.rpc("files/list_folder/continue",{cursor:r.cursor})),e(r.files)}async getStreamUrl(e){const r=this._deps.now(),i=await this._client.rpc("files/get_temporary_link",{path:e}),s=typeof i=="object"&&i!==null?i.link:void 0;if(typeof s!="string")throw new U("unexpected","files/get_temporary_link returned no link.");return{url:s,expiresAt:r+Z0}}async readRange(e,r,i){if(i<=r)return new Uint8Array;if(this._rangeRoute==="link")return this._readRangeFromLink(e,r,i);try{const n=await this._client.downloadRange(e,r,i);return this._rangeRoute="download",n}catch(n){if(this._rangeRoute==="download"||!sr(n,"network"))throw n;q.warn("A ranged download from Dropbox got no answer; trying a temporary link instead.")}const s=await this._readRangeFromLink(e,r,i);return this._rangeRoute="link",s}async _readRangeFromLink(e,r,i){const{url:s}=await this.getStreamUrl(e);let n;try{n=await this._deps.fetch(s,{headers:{Range:`bytes=${r}-${i-1}`}})}catch(o){throw new U("network","Could not read part of a file from its Dropbox link.",{cause:o})}if(!n.ok)throw new U("unexpected",`A Dropbox link answered HTTP ${n.status} to a range read.`);return du(n,r,i)}async _currentAccount(){return e1(await this._client.rpc("users/get_current_account"))}}function e1(t){if(typeof t=="object"&&t!==null){const{account_id:e,name:r,email:i}=t,s=typeof r=="object"&&r!==null?r.display_name:void 0;if(typeof e=="string"&&typeof i=="string")return{providerId:"dropbox",accountId:e,displayName:typeof s=="string"?s:i,email:i}}throw new U("unexpected","users/get_current_account returned no account_id or email.")}let jl;function Ke(t){switch(t){case"dropbox":return jl??=new t1({appKey:lp,redirectUri:`${window.location.origin}${Md}`}),jl}}function xr(t,e){return sr(e)?(q.warn(`${t} failed`,{code:e.code,message:e.message}),e.code):(q.error(`${t} failed unexpectedly`,{error:e}),"unexpected")}const r1={status:"restoring"},nr=j("connection/restore",async(t,{rejectWithValue:e})=>{try{return await Ke("dropbox").restore()}catch(r){return e(xr("Restoring the Dropbox session",r))}}),ss=j("connection/begin",async(t,{rejectWithValue:e})=>{try{await Ke("dropbox").beginConnect()}catch(r){return e(xr("Starting the Dropbox connection",r))}}),Re=j("connection/complete",async(t,{rejectWithValue:e})=>{try{return await Ke("dropbox").completeConnect(new URL(t))}catch(r){return e(xr("Completing the Dropbox connection",r))}}),at=j("connection/disconnect",async(t,{rejectWithValue:e})=>{try{await Ke("dropbox").disconnect()}catch(r){return e(xr("Disconnecting Dropbox",r))}}),mu=At({name:"connection",initialState:r1,reducers:{connectionLost(t,e){return{status:"error",error:e.payload}}},extraReducers:t=>{t.addCase(nr.pending,e=>{e.status="restoring",e.error=void 0}).addCase(nr.fulfilled,(e,r)=>{e.account=r.payload,e.status=r.payload?"connected":"disconnected"}).addCase(nr.rejected,(e,r)=>{e.account=void 0,e.status="error",e.error=r.payload??"unexpected"}).addCase(ss.pending,e=>{e.status="connecting",e.error=void 0}).addCase(ss.rejected,(e,r)=>{e.status="error",e.error=r.payload??"unexpected"}).addCase(Re.pending,e=>{e.status="connecting",e.error=void 0}).addCase(Re.fulfilled,(e,r)=>{e.status="connected",e.account=r.payload}).addCase(Re.rejected,(e,r)=>{e.status="error",e.account=void 0,e.error=r.payload??"unexpected"}).addCase(at.fulfilled,()=>({status:"disconnected"})).addCase(at.rejected,()=>({status:"disconnected"}))}}),{connectionLost:Xt}=mu.actions,i1=mu.reducer;function Gt(t){return t.connection.status}function s1(t){return t.connection.account}function gu(t){return t.connection.error}const yt=E0();function n1(){return{runsIn:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches?"installed":"tab",fromDropbox:Id(Wo())?.page==="auth-callback"}}function o1(t=cp(),e=n1()){e.fromDropbox||t.track("app_open",{runsIn:e.runsIn});const r=i=>t.track("dropbox_connect",{result:"failed",reason:i??"unexpected"});yt.startListening({actionCreator:Re.fulfilled,effect:()=>t.track("dropbox_connect",{result:"connected"})}),yt.startListening({actionCreator:ss.rejected,effect:i=>r(i.payload)}),yt.startListening({actionCreator:Re.rejected,effect:i=>r(i.payload)})}var a1={builtAt:"2026-12-09T23:30:13.087Z",commit:"ba850b4"};const vu=a1,l1="version.json";function c1(t){if(typeof t!="object"||t===null)return;const{builtAt:e}=t;return typeof e=="string"&&e!==""?e:void 0}async function d1(t,e=fetch){try{const r=await e(`/${l1}`,{cache:"no-store"});if(!r.ok)return!1;const i=c1(await r.json());return i!==void 0&&i!==t}catch{return!1}}const or=j("appUpdate/check",()=>d1(vu.builtAt),{condition:(t,{getState:e})=>!e().appUpdate.newBuildReady&&!e().appUpdate.checking}),u1=At({name:"appUpdate",initialState:{newBuildReady:!1,checking:!1},reducers:{},extraReducers:t=>{t.addCase(or.pending,e=>{e.checking=!0}).addCase(or.fulfilled,(e,r)=>{e.checking=!1,r.payload&&(e.newBuildReady=!0)}).addCase(or.rejected,e=>{e.checking=!1})}}),h1=u1.reducer;function wu(t){return t.appUpdate.newBuildReady}const yu=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function bu(t,e){return(t.trackNo??1/0)-(e.trackNo??1/0)||yu.compare(t.fileName,e.fileName)}function Ul(t){return t.join("/").toLowerCase()}function p1(t){const e={key:"",name:"",path:[],trackCount:0,folders:[],tracks:[]},r=new Map([["",e]]);for(const i of t){if(e.trackCount++,!i.folderKey){e.tracks.push(i);continue}const s=i.folderKey.split("/"),n=i.folder.split("/");let o=e;for(let a=0;a<s.length;a++){const l=s.slice(0,a+1).join("/");let d=r.get(l);if(!d){const u=o.path.concat(n[a]??s[a]);d={key:l,name:u[a],path:u,parentKey:o.key,trackCount:0,folders:[],tracks:[]},r.set(l,d),o.folders.push(d)}d.trackCount++,o=d}o.tracks.push(i)}for(const i of r.values())i.folders.sort((s,n)=>yu.compare(s.name,n.name)),i.tracks.sort(bu);return{root:e,nodes:r}}function f1(t,e){let r=e;for(;r&&!t.nodes.has(r);)r=r.slice(0,Math.max(0,r.lastIndexOf("/")));return t.nodes.get(r)??t.root}const m1=/^(?:(\d{1,3})\s*[-.)]\s*|(0\d)\s+)(?=\S)/;function g1(t){let e=t.replace(/\.[^./]+$/,"").replace(/_/g," ").replace(/\s+/g," ").trim(),r;const i=m1.exec(e);i&&(r=Number(i[1]??i[2]),e=e.slice(i[0].length));const s=e.indexOf(" - ");if(s>0){const n=e.slice(0,s).trim(),o=e.slice(s+3).trim();if(n&&o)return{title:o,artist:n,trackNo:r}}return{title:e||t,trackNo:r}}function le(t){return t.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()}function oa(t){return le(t.filter(Boolean).join(`
`))}function v1(t,e){const r=le(e).split(/\s+/).filter(Boolean);return t.filter(i=>r.every(s=>i.searchText.includes(s)))}function w1(t){return oa([t.title,t.artist,t.album,t.genre,t.path])}function Hl(t){const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function y1(t){const e=g1(t.name),r=Hl(t.path),i=r?r.slice(r.lastIndexOf("/")+1):void 0;return{id:t.id,path:t.path,folder:r,folderKey:Hl(t.pathKey),fileName:t.name,size:t.size,rev:t.rev,title:e.title,artist:e.artist,album:i,trackNo:e.trackNo,tagStatus:"pending",searchText:oa([e.title,e.artist,i,t.path])}}function b1(t,e){if(t.tagStatus=e.status,e.status!=="read")return;const{tags:r}=e;t.title=r.title??t.title,t.artist=r.artist??t.artist,t.album=r.album??t.album,t.genre=r.genre??t.genre,t.trackNo=r.trackNo??t.trackNo,t.year=r.year??t.year,t.durationSec??=r.durationSec,t.searchText=w1(t)}const _1=[{src:"/icons/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"/icons/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"/icons/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}];function aa(){return typeof navigator<"u"&&"mediaSession"in navigator}function ql(t){if(!aa())return;const e=[["play",()=>t.play()],["pause",()=>t.pause()],["seekto",r=>t.seekTo(r.seekTime??0)],["previoustrack",()=>t.previous()],["nexttrack",()=>t.next()],["seekbackward",null],["seekforward",null]];for(const[r,i]of e)try{navigator.mediaSession.setActionHandler(r,i)}catch{}}const x1=_1.filter(t=>t.purpose==="any").map(({src:t,sizes:e,type:r})=>({src:t,sizes:e,type:r}));function la(t){aa()&&(navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist??"",album:t.album??"",artwork:x1}))}function C1(t){if(!aa())return;const{mediaSession:e}=navigator;e.playbackState=t.status==="idle"?"none":t.status==="playing"||t.status==="loading"?"playing":"paused";try{const{duration:r,position:i}=t;r!==void 0&&r>0&&Number.isFinite(r)?e.setPositionState({duration:r,position:Math.min(Math.max(i,0),r),playbackRate:1}):e.setPositionState()}catch{}}const $1="application/vnd.apple.mpegurl";class k1{constructor(e,r,i,s){this._loadCount=0,this._stopped=!1,this._audio=e,this._events=r,this._attachHls=s,e.volume=$n(i.volume,0,1),e.muted=i.muted;const n=(o,a)=>e.addEventListener(o,()=>{this._stopped||a()});n("playing",()=>r.statusChanged("playing")),n("pause",()=>{e.ended||r.statusChanged("paused")}),n("waiting",()=>r.statusChanged("loading")),n("ended",()=>r.statusChanged("ended")),n("timeupdate",()=>r.positionChanged(e.currentTime)),n("durationchange",()=>{Number.isFinite(e.duration)&&r.durationChanged(e.duration)}),n("error",()=>r.failed()),e.addEventListener("volumechange",()=>r.volumeChanged(e.volume,e.muted))}async load(e,r=0){this._releaseHls(),this._stopped=!1,this._audio.src=e,r>0&&(this._audio.currentTime=r),await this._play()}async loadStream(e,r){if(!r||!this._attachHls||this._audio.canPlayType($1)!==""){await this.load(e);return}this._releaseHls(),this._stopped=!1,this._audio.removeAttribute("src"),this._audio.load();const i=this._loadCount,s=()=>i!==this._loadCount;let n;try{n=await this._attachHls(e,()=>{s()||this._events.failed()})}catch(o){q.warn("HLS stream could not start",{reason:o instanceof Error?o.message:String(o)}),s()||this._events.failed();return}if(s()){n.destroy();return}this._hls=n,await this._play()}async play(){this._stopped=!1,await this._play()}pause(){this._audio.pause()}async toggle(){this._audio.paused||this._audio.ended?(this._stopped=!1,await this._play()):this._audio.pause()}seek(e){const r=Number.isFinite(this._audio.duration)?this._audio.duration:Number.POSITIVE_INFINITY;this._audio.currentTime=$n(e,0,r),this._events.positionChanged(this._audio.currentTime)}setVolume(e){this._audio.volume=$n(e,0,1),e>0&&this._audio.muted&&(this._audio.muted=!1)}setMuted(e){this._audio.muted=e}stop(){this._releaseHls(),this._stopped=!0,this._audio.pause(),this._audio.removeAttribute("src"),this._audio.load(),this._events.statusChanged("idle")}_releaseHls(){this._loadCount+=1,this._hls?.destroy(),this._hls=void 0}async _play(){try{await this._audio.play()}catch(e){const r=e instanceof DOMException?e.name:void 0;if(r==="AbortError")return;if(r==="NotAllowedError"){this._events.statusChanged("paused");return}if(r==="NotSupportedError")return;q.warn("Audio playback could not start",{name:r??String(e)})}}}function $n(t,e,r){return Math.min(r,Math.max(e,t))}const S1="modulepreload",L1=function(t){return"/"+t},Kl={},_u=function(e,r,i){let s=Promise.resolve();if(r&&r.length>0){let o=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=o(r.map(d=>{if(d=L1(d),d in Kl)return;Kl[d]=!0;const u=d.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${p}`))return;const v=document.createElement("link");if(v.rel=u?"stylesheet":S1,u||(v.as="script"),v.crossOrigin="",v.href=d,l&&v.setAttribute("nonce",l),document.head.appendChild(v),u)return new Promise((m,g)=>{v.addEventListener("load",m),v.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&n(a.reason);return e().catch(n)})};class A1 extends Error{constructor(){super("This browser can play neither HLS nor Media Source Extensions."),this.name="HlsUnsupportedError"}}class E1 extends Error{constructor(e){super(`The HLS stream could not be loaded: ${e}.`),this.details=e,this.name="HlsStreamError"}}async function T1(t,e,r){const{default:i}=await _u(async()=>{const{default:n}=await import("./hls.light-C7zuJTdl.js");return{default:n}},[]);if(!i.isSupported())throw new A1;const s=new i;return await new Promise((n,o)=>{let a=!1;s.on(i.Events.MANIFEST_PARSED,()=>{a=!0,n()}),s.on(i.Events.ERROR,(l,d)=>{if(d.fatal){if(!a){s.destroy(),o(new E1(d.details));return}q.warn("HLS stream failed",{type:d.type,details:d.details}),r()}}),s.loadSource(e),s.attachMedia(t)}),{destroy:()=>s.destroy()}}const R1=600*1e3;class P1{constructor(e){this._links=new Map,this._deps=e}async resolvePlaybackUrl(e){const r=this._links.get(e.id);if(r&&r.rev===e.rev&&r.expiresAt-R1>this._deps.now())return r.url;const i=await this._deps.getStreamUrl(e.id);return this._links.set(e.id,{...i,rev:e.rev}),i.url}invalidate(e){this._links.delete(e)}clear(){this._links.clear()}}const M1="ms-video-host",O1="ms-video-frame";class z1{constructor(e,r=window){this._targets=[],this._loaded=!1,this._placedRect="",this._place=()=>{this._targets.some(s=>!s.isConnected)&&(this._targets=this._targets.filter(s=>s.isConnected));const i=this._loaded?this._uncoveredTarget():void 0;i?this._placeOver(i):this._placeNowhere(),this._frame=this._targets.length>0?this._window.requestAnimationFrame(this._place):void 0},this._host=e,this._window=r}show(){this._loaded=!0,this._restart()}hide(){this._loaded=!1,this._restart()}dock(e){this._targets=[...this._targets.filter(r=>r!==e),e],this._restart()}undock(e){this._targets.includes(e)&&(this._targets=this._targets.filter(r=>r!==e),this._restart())}shownOver(){return this._host.hidden?void 0:this._placedOn}_restart(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this._placedOn=void 0,this._place()}_placeOver(e){const{top:r,left:i,width:s,height:n}=e.getBoundingClientRect(),o=`${r}|${i}|${s}|${n}`;if(e===this._placedOn&&o===this._placedRect)return;const{style:a}=this._host;e!==this._placedOn&&(a.borderRadius=this._window.getComputedStyle(e).borderRadius),this._placedOn=e,this._placedRect=o,a.top=`${r}px`,a.left=`${i}px`,a.width=`${s}px`,a.height=`${n}px`,this._host.hidden=!1}_uncoveredTarget(){for(let e=this._targets.length-1;e>=0;e-=1){const r=this._targets[e];if(r.closest("[inert]")===null)return r}}_placeNowhere(){this._placedOn=void 0,this._host.hidden=!0}}function I1(t=document){const e=t.createElement("div");e.className=M1,e.hidden=!0;const r=t.createElement("div");r.className=O1,e.append(r),t.body.append(e);const i=new z1(e);return{surface:{createFrame(n,o){const a=new URLSearchParams({enablejsapi:"1",origin:t.location.origin,autoplay:"1",playsinline:"1",rel:"0",start:String(Math.max(0,Math.floor(o)))}),l=t.createElement("iframe");return l.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(n)}?${a}`,l.title="YouTube video player",l.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),l.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r.replaceChildren(l),l},show:()=>i.show(),hide:()=>i.hide()},dock:i}}class Yl extends Error{constructor(){super("YouTube’s player script could not be loaded."),this.name="YouTubeApiLoadError"}}const F1="https://www.youtube.com/iframe_api";let kn;function D1(){return kn??=new Promise((t,e)=>{if(window.YT?.Player){t(window.YT);return}const r=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{r?.(),window.YT?.Player?t(window.YT):e(new Yl)};const i=document.createElement("script");i.src=F1,i.async=!0,i.addEventListener("error",()=>{kn=void 0,i.remove(),e(new Yl)}),document.head.append(i)}),kn}class B1 extends Error{constructor(){super("The YouTube player did not become ready in time."),this.name="YouTubePlayerTimeoutError"}}const N1=-1,V1=0,j1=1,U1=2,H1=3,q1=5,K1=15e3,Y1=500,W1=6e3,Sn=-2;class X1{constructor(e,r){this._loadCount=0,this._active=!1,this._ended=!1,this._lastState=Sn,this._lastDuration=0,this._volume={volume:1,muted:!1},this._deps=e,this._events=r}async load(e,r=0){const i=++this._loadCount;this._active=!0,this._ended=!1,this._lastState=Sn,this._lastDuration=0,this._stopPolling(),this._clearStall(),this._deps.surface.show();let s;try{s=await this._ensurePlayer(e,r)}catch(o){q.warn("YouTube player could not start",{reason:o instanceof Error?o.name:String(o)}),i===this._loadCount&&this._events.failed("playback-failed");return}if(i!==this._loadCount){this._active||s.stopVideo();return}const n=this._initialId;this._initialId=void 0,n!==e&&s.loadVideoById(e,r),this._applyVolume(s),this._stall=setTimeout(()=>this._handleStall(i),W1)}play(){!this._player||!this._active||(this._ended&&this._player.seekTo(0,!0),this._player.playVideo())}pause(){this._player?.pauseVideo()}seek(e){!this._player||!this._active||(this._player.seekTo(Math.max(0,e),!0),this._events.positionChanged(Math.max(0,e)))}setVolume(e,r){this._volume={volume:e,muted:r},this._player&&this._applyVolume(this._player)}stop(){this._loadCount+=1,this._active=!1,this._stopPolling(),this._clearStall(),this._player?.stopVideo(),this._deps.surface.hide()}_ensurePlayer(e,r){return this._creating||(this._initialId=e,this._creating=this._create(e,r),this._creating.catch(()=>{this._creating=void 0,this._initialId=void 0})),this._creating}async _create(e,r){const i=await this._deps.loadApi(),s=this._deps.surface.createFrame(e,r);return await new Promise((n,o)=>{const a=setTimeout(()=>o(new B1),K1),l=new i.Player(s,{events:{onReady:()=>{clearTimeout(a),this._player=l,n(l)},onStateChange:d=>this._handleState(d.data),onError:d=>this._handleError(d.data)}})})}_handleState(e){if(this._active)switch(this._lastState=e,e){case j1:this._clearStall(),this._ended=!1,this._events.statusChanged("playing"),this._startPolling();break;case H1:this._events.statusChanged("loading");break;case U1:case q1:this._clearStall(),this._stopPolling(),this._sample(),this._events.statusChanged("paused");break;case V1:this._clearStall(),this._stopPolling(),this._ended=!0,this._sample(),this._events.statusChanged("ended");break}}_handleError(e){this._active&&(this._stopPolling(),this._clearStall(),this._events.failed(G1(e)))}_handleStall(e){e!==this._loadCount||!this._active||(this._lastState===N1||this._lastState===Sn)&&this._events.statusChanged("paused")}_startPolling(){this._poll===void 0&&(this._poll=setInterval(()=>this._sample(),Y1),this._sample())}_stopPolling(){clearInterval(this._poll),this._poll=void 0}_clearStall(){clearTimeout(this._stall),this._stall=void 0}_sample(){const e=this._player;if(!e||!this._active)return;this._events.positionChanged(e.getCurrentTime());const r=e.getDuration();r>0&&r!==this._lastDuration&&(this._lastDuration=r,this._events.durationChanged(r))}_applyVolume(e){e.setVolume(Math.round(Math.min(1,Math.max(0,this._volume.volume))*100)),this._volume.muted?e.mute():e.unMute()}}function G1(t){switch(t){case 2:case 100:return"unavailable";case 101:case 150:case 153:return"embedding-blocked";default:return"playback-failed"}}class qs extends Error{constructor(){super("initPlayer() must run before the player is used."),this.name="PlayerNotInitialisedError"}}let no,oo,ao,lo;function J1(t,e,r){const i=new Audio;i.preload="auto",no=new k1(i,t,e,(n,o)=>T1(i,n,o)),oo=new P1({getStreamUrl:n=>Ke("dropbox").getStreamUrl(n),now:()=>Date.now()});const s=I1();lo=s.dock,ao=new X1({loadApi:D1,surface:s.surface},r)}function it(){if(!no)throw new qs;return no}function Ks(){if(!oo)throw new qs;return oo}function vt(){if(!ao)throw new qs;return ao}function ar(){if(!lo)throw new qs;return lo}const xu="ms.player.volume",Z1={volume:.8,muted:!1};function Q1(t){try{const e=JSON.parse(t.getItem(xu)??"null");if(typeof e=="object"&&e!==null){const{volume:r,muted:i}=e;if(typeof r=="number"&&r>=0&&r<=1&&typeof i=="boolean")return{volume:r,muted:i}}}catch{}return Z1}function Cu(t,e){t.setItem(xu,JSON.stringify(e))}const zi="dropbox:",Ii="radio:",Fi="youtube:";function lt(t){return`${zi}${t}`}function Ys(t){return`${Ii}${t}`}function ca(t){return`${Fi}${t}`}function G(t){if(t.startsWith(zi)&&t.length>zi.length)return{kind:"track",source:"dropbox",id:t.slice(zi.length)};if(t.startsWith(Ii)&&t.length>Ii.length)return{kind:"station",id:t.slice(Ii.length)};if(t.startsWith(Fi)&&t.length>Fi.length)return{kind:"video",id:t.slice(Fi.length)}}function Vr(t){return G(t)?.kind==="station"}const tg=[1e3,3e3,8e3],eg=2e4;function rg(t){return tg[t]}function da(t){if(t.album)return t.year===void 0?t.album:`${t.album} (${t.year})`}function ua(t){return[t.artist,da(t)].filter(Boolean).join(" — ")||t.folder.slice(t.folder.lastIndexOf("/")+1)}function ig(t){let e=2166136261;for(let r=0;r<t.length;r++)e^=t.charCodeAt(r),e=Math.imul(e,16777619);return(e>>>0)%360}let Wl;function ci(t){try{return Wl??=new Intl.DisplayNames(void 0,{type:"region"}),Wl.of(t)??t}catch(e){if(e instanceof RangeError)return t;throw e}}function Xr(t){let e;try{e=new URL(t.trim())}catch(r){if(r instanceof TypeError)return;throw r}return e.protocol==="http:"||e.protocol==="https:"?e:void 0}function co(t){return t.pathname.toLowerCase().endsWith(".m3u8")}function sg(t){return t.hostname.replace(/^www\./,"")}function ng(t){const e=Xr(t);return e?e.host:t}const og=2;function ag(t){return t.source==="link"?ng(t.streams[0]):[t.country&&ci(t.country),t.tags.slice(0,og).join(", ")].filter(Boolean).join(" · ")}function lg({codec:t,bitrate:e}){return[t,e].filter(Boolean).join(" ")||void 0}function ha(t,e){return{ref:Ys(t.id),id:t.id,name:t.name,streams:t.streams,isHls:t.isHls,source:t.source,kept:e,subtitle:ag(t),format:lg(t),country:t.country,tags:t.tags}}function $u(t){return`https://www.youtube.com/watch?v=${t}`}function ku(t){return`https://i.ytimg.com/vi/${t}/mqdefault.jpg`}function cg(t){return{ref:ca(t.id),id:t.id,title:t.title,artist:t.artist,channel:t.channel,subtitle:[t.artist??t.channel,"YouTube"].filter(Boolean).join(" · "),thumbnail:ku(t.id),watchUrl:$u(t.id)}}const di=Y([t=>t.radio.stations],t=>t.map(e=>ha(e,!0))),Su=Y([t=>t.radio.found,di],(t,e)=>{const r=new Map;for(const i of Object.values(t)){const s=ha(i,!1);r.set(s.ref,s)}for(const i of e)r.set(i.ref,i);return r}),Cr=Y([t=>t.videos.videos],t=>t.map(cg).reverse()),Lu=Y([t=>t.library.tracks.entities,Su,Cr],(t,e,r)=>{const i=new Map(r.map(s=>[s.ref,s]));return s=>{const n=G(s);switch(n?.kind){case"track":{const o=t[n.id];return o&&{kind:"track",track:o}}case"video":{const o=i.get(s);return o&&{kind:"video",video:o}}case"station":{const o=e.get(s);return o&&{kind:"station",station:o}}default:return}}});function pt(t,e){const r=G(e);if(!r)return{available:!1,ref:e,reason:"not-in-library"};if(r.kind==="video"){const s=Cr(t).find(n=>n.id===r.id);return s?{available:!0,ref:e,kind:"video",video:s}:{available:!1,ref:e,reason:"video-removed"}}if(r.kind==="track"){const s=t.library.tracks.entities[r.id];if(s)return{available:!0,ref:e,kind:"track",track:s};const{status:n}=t.connection;if(n==="restoring")return{available:!1,ref:e,reason:"loading"};if(n!=="connected")return{available:!1,ref:e,reason:"not-connected"};switch(t.library.scan.status){case"done":return{available:!1,ref:e,reason:"not-in-library"};case"error":return{available:!1,ref:e,reason:"load-failed"};default:return{available:!1,ref:e,reason:"loading"}}}const i=Su(t).get(e);return i?{available:!0,ref:e,kind:"station",station:i}:{available:!1,ref:e,reason:"station-removed"}}function dg(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}function pa(t){if(t.available)return t.kind==="track"?{kind:"track",title:t.track.title,subtitle:ua(t.track)}:t.kind==="video"?{kind:"video",title:t.video.title,subtitle:t.video.subtitle}:{kind:"station",title:t.station.name,subtitle:t.station.subtitle}}function Gr(t,e){const r=pt(t,e);return r.available&&r.kind==="station"?r.station:void 0}function fa(t,e){const r=pt(t,e);return r.available&&r.kind==="video"?r.video:void 0}const ug={stations:[],found:{},played:[],failed:[],checking:[]};function Ln(t,e){return t.filter(r=>r!==e)}function An(t,e){return t.includes(e)?t:[...t,e]}const Au=At({name:"radio",initialState:ug,reducers:{stationsRestored(t,e){t.stations=e.payload},stationKept(t,e){const r=e.payload;t.stations.some(s=>s.id===r.id||r.directoryId!==void 0&&s.directoryId===r.directoryId)||t.stations.push(r),t.failed=Ln(t.failed,r.id)},stationAdded:{reducer(t,e){t.stations.push(e.payload)},prepare:({name:t,streamUrl:e,isHls:r})=>({payload:{id:js(),name:t,streams:[e],isHls:r,source:"link",tags:[],addedAt:Date.now()}})},stationRemoved(t,e){t.stations=t.stations.filter(r=>r.id!==e.payload),delete t.found[e.payload]},directoryStationsFound(t,e){for(const r of e.payload)t.found[r.id]=r},stationPlayed(t,e){t.played=An(t.played,e.payload),t.failed=Ln(t.failed,e.payload)},stationFailed(t,e){t.failed=An(t.failed,e.payload)},stationCheckStarted(t,e){t.checking=An(t.checking,e.payload)},stationCheckEnded(t,e){t.checking=Ln(t.checking,e.payload)}}}),{stationsRestored:hg,stationKept:uo,stationAdded:ma,stationRemoved:ns,directoryStationsFound:Xl,stationPlayed:pg,stationFailed:Eu,stationCheckStarted:fg,stationCheckEnded:mg}=Au.actions,gg=Au.reducer;function ga(t,e){return t.radio.stations.find(r=>r.id===e)}function vg(t,e){const r=G(e);return r?.kind==="station"&&ga(t,r.id)!==void 0}function va(t,e){return t.radio.checking.includes(e)?"checking":t.radio.failed.includes(e)?"failed":void 0}const wg={videos:[]},Tu=At({name:"videos",initialState:wg,reducers:{videosRestored(t,e){t.videos=e.payload},videoAdded:{reducer(t,e){t.videos.some(r=>r.id===e.payload.id)||t.videos.push(e.payload)},prepare:t=>({payload:{...t,addedAt:Date.now()}})},videoRemoved(t,e){t.videos=t.videos.filter(r=>r.id!==e.payload)}}}),{videosRestored:yg,videoAdded:wa,videoRemoved:Ws}=Tu.actions,bg=Tu.reducer,Di={status:"idle",position:0,volume:.8,muted:!1,retried:!1,stationReconnects:0},Mt=j("player/play",async({trackId:t,startAt:e},{getState:r,dispatch:i,rejectWithValue:s,requestId:n})=>{const o=r().library.tracks.entities[t];if(!o)return s("unexpected");let a;try{a=await Ks().resolvePlaybackUrl(o)}catch(l){const d=xr("Getting a stream link",l);return d==="auth-revoked"&&i(Xt(d)),s(d)}r().player.currentTrackId!==t||r().player.currentStart!==n||(la(o),await it().load(a,e))}),Lt=j("player/playStation",async({ref:t,retry:e},{getState:r,rejectWithValue:i})=>{const s=Gr(r(),t);if(!s)return i("unexpected");const n=e?r().player.stationReconnects%s.streams.length:0;la({title:s.name,artist:"Live radio"}),await it().loadStream(s.streams[n],s.isHls)}),Be=j("player/playVideo",async({ref:t,startAt:e},{getState:r,rejectWithValue:i})=>{const s=fa(r(),t);if(!s)return i("unexpected");r().player.currentVideoRef===t&&(it().stop(),la({title:s.title,artist:s.artist??s.channel}),await vt().load(s.id,e))}),os=j("player/playItem",async({ref:t,context:e},{dispatch:r})=>{const i=G(t);i?.kind==="track"?await r(Mt({trackId:i.id,context:e})):i?.kind==="station"?await r(Lt({ref:t,context:e})):i?.kind==="video"&&await r(Be({ref:t,context:e}))});function Ru(t){const{status:e,startingFrom:r,currentStationRef:i,stationReconnects:s}=t.player;return e==="loading"&&(r!==void 0||i!==void 0&&s>0)}const Xs=j("player/giveUpStart",async(t,{getState:e})=>{e().player.currentVideoRef?vt().stop():it().stop()}),Gs=j("player/toggle",async(t,{getState:e,dispatch:r})=>{const{currentTrackId:i,currentStationRef:s,currentVideoRef:n,status:o,position:a}=e().player;if(Ru(e())){await r(Xs());return}if(n){o==="playing"||o==="loading"?vt().pause():o==="error"||o==="idle"?await r(Be({ref:n,startAt:a})):vt().play();return}if(s){o==="playing"||o==="loading"?it().pause():await r(Lt({ref:s}));return}i&&(o==="error"||o==="idle"?await r(Mt({trackId:i,startAt:a})):await it().toggle())}),Pu=j("player/pause",async(t,{getState:e,dispatch:r})=>{Ru(e())?await r(Xs()):e().player.currentVideoRef?vt().pause():it().pause()}),Mu=j("player/resume",async(t,{getState:e,dispatch:r})=>{const{currentStationRef:i,currentVideoRef:s,status:n}=e().player;n==="idle"?await r(Gs()):s?vt().play():i?await r(Lt({ref:i})):await it().play()}),as=j("player/seek",async(t,{getState:e,dispatch:r})=>{const{currentStationRef:i,currentVideoRef:s,status:n}=e().player;i||(n==="idle"?r(Bi(t)):s?vt().seek(t):it().seek(t))}),_g=j("player/setVolume",async t=>{it().setVolume(t),Cu(localStorage,{volume:t,muted:!1})}),xg=j("player/toggleMute",async(t,{getState:e})=>{const{volume:r,muted:i}=e().player;it().setMuted(!i),Cu(localStorage,{volume:r,muted:!i})}),En=j("player/recover",async(t,{getState:e,dispatch:r})=>{const{currentTrackId:i,currentStationRef:s,position:n,retried:o}=e().player;if(s){await r(Cg(s));return}if(i){if(o){r(zu());return}Ks().invalidate(i),await r(Mt({trackId:i,startAt:n,retry:!0}))}}),Cg=j("player/reconnectStation",async(t,{getState:e,dispatch:r})=>{const i=e().player.stationReconnects,s=rg(i);if(s===void 0){it().stop(),r(zu());return}r(po()),await new Promise(o=>setTimeout(o,s));const n=e().player;n.currentStationRef!==t||n.status!=="loading"||n.stationReconnects!==i+1||await r(Lt({ref:t,retry:!0}))});function Tn(t,e){e===null?t.context=void 0:e!==void 0&&(t.context=e)}function Rn(t){if(!(t.currentStationRef!==void 0||t.currentVideoRef!==void 0))return{...Di,volume:t.volume,muted:t.muted}}const Ou=At({name:"player",initialState:Di,reducers:{playbackStatusChanged(t,e){t.status=e.payload,e.payload==="playing"&&(t.startingFrom=void 0,t.error=void 0,t.retried=!1,t.stationReconnects=0)},positionChanged(t,e){t.position=e.payload},durationChanged(t,e){e.payload.trackId===t.currentTrackId&&(t.duration=e.payload.seconds)},volumeChanged(t,e){t.volume=e.payload.volume,t.muted=e.payload.muted},playbackFailed(t){t.status="error",t.error="playback-failed"},itemDurationChanged(t,e){t.currentVideoRef!==void 0&&(t.duration=e.payload)},videoFailed(t,e){t.status="error",t.error=e.payload},stationReconnecting(t){t.status="loading",t.error=void 0,t.stationReconnects+=1},playerRestored(t,e){const{ref:r,context:i,position:s,duration:n}=e.payload,o=G(r);o&&(o.kind==="track"?t.currentTrackId=o.id:o.kind==="station"?t.currentStationRef=r:t.currentVideoRef=r,t.context=i,t.status="idle",t.position=s,t.duration=n)}},extraReducers:t=>{t.addCase(Mt.pending,(e,r)=>{const{trackId:i,startAt:s,retry:n,context:o}=r.meta.arg;e.startingFrom=s??0,e.currentStart=r.meta.requestId,i!==e.currentTrackId&&(e.duration=void 0),e.currentTrackId=i,e.currentStationRef=void 0,e.currentVideoRef=void 0,Tn(e,o),e.status="loading",e.position=s??0,e.error=void 0,e.retried=n??!1,e.stationReconnects=0}).addCase(Mt.rejected,(e,r)=>{r.meta.arg.trackId!==e.currentTrackId||r.meta.requestId!==e.currentStart||(e.status="error",e.error=r.payload??"unexpected")}).addCase(Lt.pending,(e,r)=>{const{ref:i,retry:s,context:n}=r.meta.arg;e.startingFrom=0,e.currentStart=r.meta.requestId,e.currentStationRef=i,e.currentTrackId=void 0,e.currentVideoRef=void 0,Tn(e,n),e.status="loading",e.position=0,e.duration=void 0,e.error=void 0,e.retried=!1,s||(e.stationReconnects=0)}).addCase(Lt.rejected,(e,r)=>{r.meta.arg.ref===e.currentStationRef&&(e.status="error",e.error=r.payload??"unexpected")}).addCase(Xs.pending,e=>{e.status="idle",e.startingFrom!==void 0&&(e.position=e.startingFrom),e.startingFrom=void 0,e.currentStart=void 0}).addCase(Be.pending,(e,r)=>{const{ref:i,startAt:s,context:n}=r.meta.arg;e.startingFrom=s??0,e.currentStart=r.meta.requestId,e.currentVideoRef=i,e.currentTrackId=void 0,e.currentStationRef=void 0,Tn(e,n),e.status="loading",e.position=s??0,e.duration=void 0,e.error=void 0,e.retried=!1,e.stationReconnects=0}).addCase(Be.rejected,(e,r)=>{r.meta.arg.ref===e.currentVideoRef&&(e.status="error",e.error=r.payload??"unexpected")}).addCase(Ws,(e,r)=>ca(r.payload)===e.currentVideoRef?{...Di,volume:e.volume,muted:e.muted}:void 0).addCase(ns,(e,r)=>Ys(r.payload)===e.currentStationRef?{...Di,volume:e.volume,muted:e.muted}:void 0).addCase(at.fulfilled,Rn).addCase(at.rejected,Rn).addCase(Xt,Rn)}}),{playbackStatusChanged:$e,positionChanged:Bi,durationChanged:ho,volumeChanged:Pn,playbackFailed:zu,stationReconnecting:po,itemDurationChanged:$g,videoFailed:kg,playerRestored:Sg}=Ou.actions,Lg=Ou.reducer;function $r(t){return t.player}function ya(t){return t.player.currentTrackId}function kr(t){return t.player.status}function Sr(t){const e=t.player.currentTrackId;return e===void 0?void 0:t.library.tracks.entities[e]}function Ag(t){const{currentTrackId:e}=t.player;if(e===void 0||t.library.tracks.entities[e])return!1;const r=Gt(t),{status:i}=t.library.scan;return r!=="disconnected"&&r!=="error"&&(i==="idle"||i==="scanning")}function Iu(t){return t.player.currentStationRef}function Fu(t){const e=t.player.currentStationRef;return e===void 0?void 0:Gr(t,e)}function Eg(t){return t.player.currentVideoRef}function Du(t){const e=t.player.currentVideoRef;return e===void 0?void 0:fa(t,e)}function Tg(t){const{currentTrackId:e,currentStationRef:r,currentVideoRef:i}=t.player;return e!==void 0||r!==void 0||i!==void 0}const ui="MusicOn",Pe="MusicOn",Rg=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),ls=w0({sortComparer:(t,e)=>Rg.compare(t.path,e.path)}),ki={tracks:ls.getInitialState(),scan:{status:"idle",listed:0},tags:{}},jt=j("library/scan",async(t,{dispatch:e,rejectWithValue:r})=>{const i=[];try{await Ke("dropbox").listAudioFiles(s=>{const n=s.map(y1);for(const o of n)i.push(o.id);e(Nu(n))})}catch(s){const n=xr(`Listing the ${Pe} folder`,s);return n==="auth-revoked"&&e(Xt(n)),r(n)}return i},{condition:(t,{getState:e})=>e().library.scan.status!=="scanning"}),Jr=j("library/ensureListed",async(t,{dispatch:e})=>{await e(jt())},{condition:(t,{getState:e})=>e().library.scan.status==="idle"}),Bu=At({name:"library",initialState:ki,reducers:{tracksListed(t,e){const r=e.payload.filter(i=>t.tracks.entities[i.id]?.rev!==i.rev);ls.setMany(t.tracks,r),t.scan.listed+=e.payload.length},tagsRead(t,e){let r=0,i;for(const{id:s,rev:n,outcome:o}of e.payload){const a=t.tracks.entities[s];a?.rev===n&&(b1(a,o),r++,o.status==="failed"&&(i=o.reason??"unexpected"))}r>0&&(t.tags.error=i)},tagRetryRequested(t){for(const e of Object.values(t.tracks.entities))e.tagStatus==="failed"&&(e.tagStatus="pending");t.tags.error=void 0}},extraReducers:t=>{t.addCase(jt.pending,e=>{e.scan={status:"scanning",listed:0}}).addCase(jt.fulfilled,(e,r)=>{const i=new Set(r.payload);ls.removeMany(e.tracks,e.tracks.ids.filter(s=>!i.has(s))),e.scan.status="done"}).addCase(jt.rejected,(e,r)=>{e.scan.status="error",e.scan.error=r.payload??"unexpected"}).addCase(ho,(e,r)=>{const i=e.tracks.entities[r.payload.trackId];i&&(i.durationSec=r.payload.seconds)}).addCase(at.fulfilled,()=>ki).addCase(at.rejected,()=>ki).addCase(Xt,()=>ki)}}),{tracksListed:Nu,tagsRead:Vu,tagRetryRequested:fo}=Bu.actions,Pg=Bu.reducer,ju=ls.getSelectors(t=>t.library.tracks),pr=ju.selectAll,Mg=ju.selectTotal;function Js(t){return t.library.scan}function Og(t){return t.library.tags.error}const Uu=Y([pr],t=>{let e=0,r=0;for(const i of t)i.tagStatus==="pending"?e++:i.tagStatus==="failed"&&r++;return{total:t.length,pending:e,failed:r}}),ba=Y([pr],t=>p1(t)),ce="favorites";function cs(){return{id:ce,name:"Favorites",createdAt:0,entries:[]}}function Ht(t){return t.id===ce}function Ut(t,e){return t.entries.some(r=>r.ref===e)}function zg(t,e){return Ut(t,e.ref)?!1:(Ht(t)?t.entries.unshift(e):t.entries.push(e),!0)}function Ig(t,e){const r=t.entries.findIndex(i=>i.ref===e);return r===-1?!1:(t.entries.splice(r,1),!0)}function Hu(t){const e={tracks:0,videos:0,stations:0};for(const r of t.entries){const{kind:i}=r.snapshot;i==="station"?e.stations++:i==="video"?e.videos++:e.tracks++}return e}function _a(t){const{tracks:e,videos:r,stations:i}=Hu(t),s=[];return e>0&&s.push(`${e.toLocaleString()} ${e===1?"track":"tracks"}`),r>0&&s.push(`${r.toLocaleString()} ${r===1?"video":"videos"}`),i>0&&s.push(`${i.toLocaleString()} ${i===1?"station":"stations"}`),s.length>0?s.join(" · "):"Empty"}function qu(t){return le(t).replace(/\s+/g," ").trim()}function Zs(t){return(t.artist?qu(t.artist):"")||void 0}function Ku(t){return qu(t.album??t.folder.slice(t.folder.lastIndexOf("/")+1))}const Yu=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Fg(t,e,r){const i=new Map;for(const n of t){if(Zs(n)!==e)continue;const o=Ku(n);let a=i.get(o);a||(a={key:o,name:n.album??n.folder.slice(n.folder.lastIndexOf("/")+1),tracks:[]},i.set(o,a)),a.tracks.push(n),n.year!==void 0&&(a.year===void 0||n.year>a.year)&&(a.year=n.year)}const s=[...i.values()];for(const n of s)n.tracks.sort((o,a)=>Yu.compare(o.folderKey,a.folderKey)||bu(o,a));return s.sort((n,o)=>{const a=n.key===r,l=o.key===r;return a!==l?a?-1:1:Dg(n,o)})}function Dg(t,e){return t.year!==e.year?t.year===void 0?1:e.year===void 0?-1:e.year-t.year:Yu.compare(t.name,e.name)}function Bg(t){const e=t.pathname.toLowerCase();return e.endsWith(".pls")||e.endsWith(".m3u")}function Ng(t){return t.includes("#EXT-X-")}function Vg(t,e){for(const r of t.split(/\r?\n/)){const i=r.trim();if(!i||i.startsWith("#")||i.startsWith("["))continue;const s=/^File\d+\s*=\s*(.+)$/i.exec(i);if(!s&&/^[A-Za-z]+\d*\s*=/.test(i))continue;const n=jg(s?s[1]:i,e);if(n)return n}}function jg(t,e){let r;try{r=new URL(t.trim(),e)}catch(i){if(i instanceof TypeError)return;throw i}return r.protocol==="http:"||r.protocol==="https:"?r:void 0}async function Wu(t,e){const r=Xr(t);if(!r)return{ok:!1,reason:"invalid-url"};let i=r,s=co(r);if(Bg(r)){let n;try{n=await e.fetchText(r.href)}catch{return{ok:!1,reason:"playlist-unreadable"}}if(Ng(n))s=!0;else{const o=Vg(n,r);if(!o)return{ok:!1,reason:"playlist-empty"};i=o,s=co(o)}}if(e.secureContext&&i.protocol==="http:"){const n=new URL(i.href);return n.protocol="https:",await e.probe(n.href,s)?{ok:!0,streamUrl:n.href,isHls:s}:{ok:!1,reason:"insecure"}}return await e.probe(i.href,s)?{ok:!0,streamUrl:i.href,isHls:s}:{ok:!1,reason:"unplayable",stream:{streamUrl:i.href,isHls:s}}}const Xu=12e3,Ug="application/vnd.apple.mpegurl";class Hg extends Error{constructor(e){super(`Fetching the playlist file failed with HTTP ${e}.`),this.status=e,this.name="PlaylistFetchError"}}function Gu(){return{fetchText:qg,probe:Kg,secureContext:location.protocol==="https:"}}async function qg(t){const e=await fetch(t);if(!e.ok)throw new Hg(e.status);return e.text()}async function Kg(t,e){if(e&&new Audio().canPlayType(Ug)==="")return Yg(t);const r=new Audio;r.muted=!0,r.preload="metadata";try{return await new Promise(i=>{const s=setTimeout(()=>i(!1),Xu),n=o=>()=>{clearTimeout(s),i(o)};r.addEventListener("loadedmetadata",n(!0),{once:!0}),r.addEventListener("error",n(!1),{once:!0}),r.src=t})}finally{r.removeAttribute("src"),r.load()}}async function Yg(t){try{return(await fetch(t,{signal:AbortSignal.timeout(Xu)})).ok}catch{return!1}}const Mn=new Map,Ju=j("radio/keepStation",async(t,{getState:e,dispatch:r})=>{const i=G(t);if(i?.kind!=="station")return!1;const{id:s}=i;if(ga(e(),s))return!0;const n=e().radio.found[s];if(!n)return!1;if(e().radio.played.includes(s))return r(uo({...n,addedAt:Date.now()})),!0;const o=Mn.get(s);if(o)return o;const a=(async()=>{r(fg(s));try{const l=await Wu(n.streams[0],Gu());return l.ok?(r(uo({...n,streams:[l.streamUrl,...n.streams.slice(1)],isHls:l.isHls,addedAt:Date.now()})),!0):(r(Eu(s)),!1)}finally{r(mg(s)),Mn.delete(s)}})();return Mn.set(s,a),a}),Wg={playlists:[cs()]},xa=80,Zu=At({name:"playlists",initialState:Wg,reducers:{playlistsRestored(t,e){const r=e.payload.find(i=>i.id===ce)??cs();t.playlists=[r,...e.payload.filter(i=>i!==r)]},playlistCreated(t,e){t.playlists.some(r=>r.id===e.payload.id)||t.playlists.push(e.payload)},playlistRenamed(t,e){const r=t.playlists.find(s=>s.id===e.payload.id),i=e.payload.name.trim().slice(0,xa);r&&!Ht(r)&&i&&(r.name=i)},playlistDeleted(t,e){t.playlists=t.playlists.filter(r=>r.id!==e.payload||Ht(r))},entryAdded(t,e){const r=t.playlists.find(i=>i.id===e.payload.playlistId);r&&zg(r,e.payload.entry)},entryRemoved(t,e){const r=t.playlists.find(i=>i.id===e.payload.playlistId);r&&Ig(r,e.payload.ref)},snapshotsRefreshed(t,e){const r=new Map(e.payload.map(({ref:i,snapshot:s})=>[i,s]));for(const i of t.playlists)for(const s of i.entries){const n=r.get(s.ref);n&&!Jg(s.snapshot,n)&&(s.snapshot=n)}}}}),{playlistsRestored:Xg,playlistCreated:Qu,playlistRenamed:th,playlistDeleted:eh,entryAdded:rh,entryRemoved:Ca,snapshotsRefreshed:Gl}=Zu.actions,Gg=Zu.reducer;function Jg(t,e){return t.kind===e.kind&&t.title===e.title&&t.subtitle===e.subtitle}async function ih(t,e){return!Vr(t)||e(Ju(t)).unwrap()}const sh=j("playlists/toggleItem",async({playlistId:t,ref:e},{getState:r,dispatch:i})=>{const s=qt(r(),t);if(!s)return;if(Ut(s,e)){i(Ca({playlistId:t,ref:e}));return}if(!await ih(e,i))return;const n=qt(r(),t);if(!n||Ut(n,e))return;const o=pa(pt(r(),e));o&&i(rh({playlistId:t,entry:{ref:e,addedAt:Date.now(),snapshot:o}}))});function nh(t){return sh({playlistId:ce,ref:t})}const Zg=j("playlists/create",async({name:t,ref:e},{getState:r,dispatch:i})=>{const s=t.trim().slice(0,xa);if(!s)return;const n=[],a=e!==void 0&&await ih(e,i)?pa(pt(r(),e)):void 0;e!==void 0&&a&&n.push({ref:e,addedAt:Date.now(),snapshot:a});const l=js();return i(Qu({id:l,name:s,createdAt:Date.now(),entries:n})),l});function Lr(t){return t.playlists.playlists}function qt(t,e){return e===void 0?void 0:t.playlists.playlists.find(r=>r.id===e)}function oh(t){return qt(t,ce)??t.playlists.playlists[0]}const ah=Y([oh],t=>new Set(t.entries.map(e=>e.ref)));function Qg(t){const e=new Set,r=[];for(const i of t.playlists.playlists)for(const{ref:s}of i.entries){if(e.has(s))continue;e.add(s);const n=pa(pt(t,s));n&&r.push({ref:s,snapshot:n})}return r}const lh="ms.recent.plays";function tv(t,e){const r=t.at(-1),i=r?Math.max(e.playedAt,r.playedAt+1):e.playedAt;return[...t,{ref:e.ref,playedAt:i}].slice(-1e3)}function ev(t){let e;try{e=JSON.parse(t.getItem(lh)??"[]")}catch{return[]}if(!Array.isArray(e))return[];const r=[];for(const i of e){if(typeof i!="object"||i===null)continue;const{ref:s,trackId:n,playedAt:o}=i,a=typeof s=="string"&&G(s)?s:typeof n=="string"&&n?lt(n):void 0;a===void 0||typeof o!="number"||!Number.isFinite(o)||r.length>0&&o<=r[r.length-1].playedAt||r.push({ref:a,playedAt:o})}return r.slice(-1e3)}function rv(t,e){try{t.setItem(lh,JSON.stringify(e))}catch(r){q.warn("Recent plays could not be saved on this device",{reason:r instanceof Error?r.name:String(r)})}}const iv={plays:[]},ch=At({name:"recent",initialState:iv,reducers:{playsRestored(t,e){t.plays=e.payload},listeningStarted(t,e){t.current={...e.payload,counted:!1}},playCounted(t){const{current:e}=t;!e||e.counted||(t.plays=tv(t.plays,{ref:e.ref,playedAt:e.startedAt}),e.startedAt=t.plays[t.plays.length-1].playedAt,e.counted=!0)},recentCleared(t){t.plays=[]}},extraReducers:t=>{const e=r=>{const i=r.current&&G(r.current.ref)?.kind;r.current&&i!=="station"&&i!=="video"&&(r.current=void 0)};t.addCase(at.fulfilled,e).addCase(at.rejected,e).addCase(Xt,e)}}),{playsRestored:sv,listeningStarted:nv,playCounted:Jl,recentCleared:$a}=ch.actions,ov=ch.reducer;function Zl(t){return`${t.playedAt}:${t.ref}`}const ka=Y([t=>t.recent.plays,t=>t.recent.current,Lu],(t,e,r)=>{const i=e&&!e.counted?e:void 0,s=new Map;for(const a of t)Vr(a.ref)&&s.set(a.ref,a.playedAt);i&&Vr(i.ref)&&s.set(i.ref,i.startedAt);const n=[];for(const a of t){if(Vr(a.ref)&&s.get(a.ref)!==a.playedAt)continue;const l=r(a.ref);if(!l)continue;const d=e?.counted===!0&&e.startedAt===a.playedAt&&e.ref===a.ref;n.push({key:Zl(a),ref:a.ref,playedAt:a.playedAt,current:d,...l})}const o=i&&r(i.ref);return i&&o&&n.push({key:Zl({ref:i.ref,playedAt:i.startedAt}),ref:i.ref,playedAt:i.startedAt,current:!0,...o}),n});function dh(t){return t.recent.plays.length>0&&t.connection.status==="connected"&&t.library.scan.status!=="done"}function uh(t){return t.recent.plays.length}const Ne=[],ve=Y([Sr,Du,Fu],(t,e,r)=>t?{kind:"track",track:t}:e?{kind:"video",video:e}:r&&{kind:"station",station:r});function av(t){switch(t.kind){case"track":return lt(t.track.id);case"video":return t.video.ref;case"station":return t.station.ref}}const lv=Y([Sr],t=>t&&Zs(t)),cv=Y([Sr],t=>t&&Ku(t)),dv=Y([ba,t=>Sr(t)?.folderKey],(t,e)=>e===void 0?Ne:t.nodes.get(e)?.tracks??Ne),uv=Y([pr,lv,cv],(t,e,r)=>e===void 0?Ne:Fg(t,e,r??"")),hv=Y([Cr,ve],(t,e)=>e?.kind==="video"?t.filter(r=>r.channel===e.video.channel&&r.ref!==e.video.ref):Ne),pv=Y([Lr,ve],(t,e)=>{if(!e)return Ne;const r=av(e);return t.filter(i=>!Ht(i)&&Ut(i,r))});function hh(t,e){switch(t.by){case"artist":return(e.kind==="track"?Zs(e.track):void 0)===t.key;case"channel":return e.kind==="video"&&e.video.channel===t.key;case"country":return e.kind==="station"&&e.station.country===t.key;case"stations":return e.kind==="station"}}function fv(t){const e=Zs({artist:t});return e===void 0||t===void 0?void 0:{by:"artist",key:e,label:t}}function ph(t){switch(t.kind){case"track":return fv(t.track.artist);case"video":return{by:"channel",key:t.video.channel,label:t.video.channel};case"station":return}}const fh=Y([ve],t=>{if(t?.kind!=="station")return t&&ph(t);const{country:e}=t.station;return e===void 0?void 0:{by:"country",key:e,label:ci(e)}}),mh=Y([ve],t=>t?.kind==="station"?{by:"stations",label:"Stations"}:t&&ph(t)),mv=Y([ka,fh],(t,e)=>e===void 0?Ne:t.filter(r=>hh(e,r)));function gh(t){return oh(t).entries}const gv=Y([gh,mh,Lu],(t,e,r)=>e===void 0?Ne:t.filter(i=>{const s=r(i.ref);return s!==void 0&&hh(e,s)})),vv={corner:"bottom",closed:!1},vh=j("playerBox/close",async(t,{getState:e,dispatch:r})=>{const{status:i}=e().player;(i==="playing"||i==="loading")&&await r(Pu())}),wh=At({name:"playerBox",initialState:vv,reducers:{boxCornerRestored(t,e){t.corner=e.payload},boxMoved(t,e){t.corner=e.payload}},extraReducers:t=>{t.addCase(vh.pending,e=>{e.closed=!0}).addCase($e,(e,r)=>{r.payload==="playing"&&(e.closed=!1)}).addMatcher(gt(Mt.pending,Lt.pending,Be.pending,Gs.pending,Mu.pending),e=>{e.closed=!1})}}),{boxCornerRestored:wv,boxMoved:yh}=wh.actions,yv=wh.reducer;function bv(t){return t.playerBox.corner}function _v(t){return!t.playerBox.closed&&ve(t)!==void 0}const Ql={open:!1,query:""},bh=At({name:"search",initialState:Ql,reducers:{searchOpened(t){t.open=!0},searchQueryChanged(t,e){t.query=e.payload},searchClosed(){return Ql}}}),{searchOpened:xv,searchQueryChanged:Cv,searchClosed:_h}=bh.actions,$v=bh.reducer;function xh(t){return t.search.open}function kv(t){return t.search.query}const Ch=At({name:"ui",initialState:{},reducers:{sheetOpened(t,e){t.sheet=e.payload},sheetClosed(t){t.sheet=void 0},pageTitleShown(t,e){const{owner:r,text:i,back:s,add:n}=e.payload,o=t.pageTitle;o?.owner===r&&o.text===i&&o.back?.label===s?.label&&o.back?.path===s?.path&&o.add?.label===n?.label&&o.add?.sheet===n?.sheet||(t.pageTitle=e.payload)},pageTitleGone(t,e){t.pageTitle?.owner===e.payload&&(t.pageTitle=void 0)}},extraReducers:t=>{t.addCase(ma,e=>{e.sheet?.kind==="add-station"&&(e.sheet=void 0)}).addCase(wa,e=>{e.sheet?.kind==="add-video"&&(e.sheet=void 0)})}}),{sheetOpened:wt,sheetClosed:se,pageTitleShown:Sv,pageTitleGone:Lv}=Ch.actions,Av=Ch.reducer;function tc(t){return t.ui.sheet}function Ev(t){return t.ui.pageTitle}const w=K2({reducer:{appUpdate:h1,connection:i1,library:Pg,player:Lg,playerBox:yv,playlists:Gg,radio:gg,recent:ov,search:$v,ui:Av,videos:bg},middleware:t=>t().prepend(yt.middleware)}),Tv=1800*1e3;function Rv(){const t=()=>{document.visibilityState==="visible"&&w.dispatch(or())};w.dispatch(or()),document.addEventListener("visibilitychange",t),addEventListener("focus",t),setInterval(t,Tv)}const mo=128,Pv=new TextDecoder("windows-1252");function Si(t,e,r){const i=t.subarray(e,e+r),s=i.indexOf(0);return Pv.decode(s===-1?i:i.subarray(0,s)).replace(/\s+/g," ").trim()||void 0}function Mv(t){if(t.length!==mo||t[0]!==84||t[1]!==65||t[2]!==71)return;const e=Si(t,3,30),r=Si(t,33,30),i=Si(t,63,30);if(!e&&!r&&!i)return;const s=Number(Si(t,93,4)),n=t[125]===0&&t[126]!==0?t[126]:void 0;return{title:e,artist:r,album:i,year:Number.isInteger(s)&&s>0?s:void 0,trackNo:n}}const Ov=64*1024,zv=4*1024,Iv=2*1024*1024,ec=10,Fv=10,Dv=16;function Bv(t){if(t.length<ec||t[0]!==73||t[1]!==68||t[2]!==51||((t[6]|t[7]|t[8]|t[9])&128)!==0)return;const e=t[6]<<21|t[7]<<14|t[8]<<7|t[9],r=(t[5]&Dv)===0?0:Fv;return ec+e+r}async function Nv(t,e){if(e<=0)return{status:"missing"};let r=await t(0,Math.min(Ov,e));const i=Bv(r);if(i!==void 0){const n=Math.min(i+zv,e);if(n>Iv)return{status:"missing"};r.length<n&&(r=Kv(r,await t(r.length,n)))}let s=await Vv(r,i??0,e);if(!qv(s)&&e>=mo){const n=Mv(await t(e-mo,e));n&&(s={...s,...$h(n)})}return s&&Object.keys(s).length>0?{status:"read",tags:s}:{status:"missing"}}async function Vv(t,e,r){try{const{parseBuffer:i}=await _u(async()=>{const{parseBuffer:n}=await import("./core-DihCElir.js").then(o=>o.ax);return{parseBuffer:n}},[]),s=await i(t,{mimeType:"audio/mpeg",size:r},{skipCovers:!0,skipPostHeaders:!0});return jv(s,t.length-e,r-e)}catch{return}}function jv(t,e,r){const{common:i,format:s}=t,n=Math.round(Uv(s,e,r));return $h({title:Fr(i.title),artist:Fr(i.artist)??Fr(i.albumartist),album:Fr(i.album),genre:Fr(i.genre?.[0]),trackNo:Hv(i.track.no),year:rc(i.year)??rc(Number(i.date?.slice(0,4))),durationSec:n>0?n:void 0})}function Uv(t,e,r){const{duration:i,bitrate:s}=t;if(i===void 0||!Number.isFinite(i))return 0;if(!s||s<=0)return i;const n=Math.max(0,e)*8/s;return Math.abs(i-n)<=Math.max(1,n*.05)?Math.max(0,r)*8/s:i}function Fr(t){return t?.replace(/[\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim()||void 0}function Hv(t){return t!=null&&Number.isInteger(t)&&t>0?t:void 0}function rc(t){return t!==void 0&&Number.isInteger(t)&&t>=1e3&&t<=2999?t:void 0}function qv(t){return t!==void 0&&(t.title!==void 0||t.artist!==void 0||t.album!==void 0)}function $h(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function Kv(t,e){const r=new Uint8Array(t.length+e.length);return r.set(t),r.set(e,t.length),r}const go=(t,e)=>e.some(r=>t instanceof r);let ic,sc;function Yv(){return ic||(ic=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction])}function Wv(){return sc||(sc=["advance","continue","continuePrimaryKey"].map(t=>IDBCursor.prototype[t]))}const vo=new WeakMap,On=new WeakMap,Qs=new WeakMap;function Xv(t){const e=new Promise((r,i)=>{const s=()=>{t.removeEventListener("success",n),t.removeEventListener("error",o)},n=()=>{r(ne(t.result)),s()},o=()=>{i(t.error),s()};t.addEventListener("success",n),t.addEventListener("error",o)});return Qs.set(e,t),e}function Gv(t){if(vo.has(t))return;const e=new Promise((r,i)=>{const s=()=>{t.removeEventListener("complete",n),t.removeEventListener("error",o),t.removeEventListener("abort",o)},n=()=>{r(),s()},o=()=>{i(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",n),t.addEventListener("error",o),t.addEventListener("abort",o)});vo.set(t,e)}let wo={get(t,e,r){if(t instanceof IDBTransaction){if(e==="done")return vo.get(t);if(e==="store")return r.objectStoreNames[1]?void 0:r.objectStore(r.objectStoreNames[0])}return ne(t[e])},set(t,e,r){return t[e]=r,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function kh(t){wo=t(wo)}function Jv(t){return Wv().includes(t)?function(...e){return t.apply(yo(this),e),ne(this.request)}:function(...e){return ne(t.apply(yo(this),e))}}function Zv(t){return typeof t=="function"?Jv(t):(t instanceof IDBTransaction&&Gv(t),go(t,Yv())?new Proxy(t,wo):t)}function ne(t){if(t instanceof IDBRequest)return Xv(t);if(On.has(t))return On.get(t);const e=Zv(t);return Object.is(e,t)||(On.set(t,e),Qs.set(e,t)),e}const yo=t=>Qs.get(t);function Qv(t,e,{blocked:r,upgrade:i,blocking:s,terminated:n}={}){const o=indexedDB.open(t,e),a=ne(o);return i&&o.addEventListener("upgradeneeded",l=>{i(ne(o.result),l.oldVersion,l.newVersion,ne(o.transaction),l)}),r&&o.addEventListener("blocked",l=>r(l.oldVersion,l.newVersion,l)),a.then(l=>{n&&l.addEventListener("close",()=>n()),s&&l.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}function t3(t,{blocked:e}={}){const r=indexedDB.deleteDatabase(t);return e&&r.addEventListener("blocked",i=>e(i.oldVersion,i)),ne(r).then(()=>{})}const e3=["get","getKey","getAll","getAllKeys","count"],r3=["put","add","delete","clear"],zn={};function nc(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(zn[e])return zn[e];const r=e.replace(/FromIndex$/,""),i=e!==r,s=r3.includes(r);if(!(r in(i?IDBIndex:IDBObjectStore).prototype)||!(s||e3.includes(r)))return;const n=async function(o,...a){const l=this.transaction(o,s?"readwrite":"readonly");let d=l.store;return i&&(d=d.index(a.shift())),(await Promise.all([d[r](...a),s&&l.done]))[0]};return zn[e]=n}kh(t=>({...t,get:(e,r,i)=>nc(e,r)||t.get(e,r,i),has:(e,r)=>!!nc(e,r)||t.has(e,r)}));const i3=["advance","continue","continuePrimaryKey"],oc={},bo=new WeakMap,Sh=new WeakMap,s3={get(t,e){if(!i3.includes(e))return t[e];let r=oc[e];return r||(r=oc[e]=function(...i){bo.set(this,Sh.get(this)[e](...i))}),r}};async function*n3(...t){let e=this;if(e instanceof IDBCursor||(e=await e.openCursor(...t)),!e)return;e=e;const r=new Proxy(e,s3);for(Sh.set(r,e),Qs.set(r,yo(e));e;)yield r,e=await(bo.get(r)||e.continue()),bo.delete(r)}function ac(t,e){return e===Symbol.asyncIterator&&go(t,[IDBIndex,IDBObjectStore,IDBCursor])||e==="iterate"&&go(t,[IDBIndex,IDBObjectStore])}kh(t=>({...t,get(e,r,i){return ac(e,r)?n3:t.get(e,r,i)},has(e,r){return ac(e,r)||t.has(e,r)}}));const lc=1,Ni="tags",o3=1;function lr(t,e){return`${t}:${e}`}function Lh(t){return`musicon-tags:${t}`}async function a3(t){const e=await Qv(Lh(t),o3,{upgrade(r){r.createObjectStore(Ni)}});return new c3(e)}function l3(t){return t3(Lh(t))}const cc={get:async()=>new Map,put:async()=>{},retain:async()=>{},close:()=>{}};class c3{constructor(e){this._db=e}async get(e){const r=new Map;if(e.length===0)return r;const i=this._db.transaction(Ni),s=await Promise.all(e.map(n=>i.store.get(n)));return await i.done,e.forEach((n,o)=>{const a=s[o];a?.parser===lc&&r.set(n,a.outcome)}),r}async put(e){if(e.length===0)return;const r=this._db.transaction(Ni,"readwrite");for(const[i,s]of e){const n={parser:lc,outcome:s};r.store.put(n,i)}await r.done}async retain(e){const r=this._db.transaction(Ni,"readwrite");for(let i=await r.store.openKeyCursor();i;i=await i.continue())e.has(String(i.key))||r.store.delete(i.key);await r.done}close(){this._db.close()}}class d3{constructor(e){this._waiting=[],this._known=new Set,this._running=0,this._results=[],this._generation=0,this._options=e}get size(){return this._waiting.length+this._running}enqueue(e){for(const r of e){const i=lr(r.id,r.rev);this._known.has(i)||(this._known.add(i),this._waiting.push(r))}this._pump()}prioritize(e){const r=this._waiting.findIndex(i=>i.id===e);r>0&&this._waiting.unshift(...this._waiting.splice(r,1))}reset(){this._generation++,this._waiting.length=0,this._known.clear(),this._results=[],this._running=0,clearTimeout(this._timer),this._timer=void 0}_pump(){for(;this._running<this._options.concurrency;){const e=this._waiting.shift();if(!e)return;this._running++,this._run(e,this._generation)}}async _run(e,r){let i;try{i=await this._options.read(e)}catch(s){i={status:"failed",reason:sr(s)?s.code:"unexpected"}}r===this._generation&&(this._running--,this._known.delete(lr(e.id,e.rev)),this._results.push({id:e.id,rev:e.rev,outcome:i}),this._pump(),this._scheduleFlush())}_scheduleFlush(){if(this._running===0&&this._waiting.length===0){this._flush();return}this._timer??=setTimeout(()=>this._flush(),this._options.flushMs)}_flush(){if(clearTimeout(this._timer),this._timer=void 0,this._results.length===0)return;const e=this._results;this._results=[];try{this._options.deliver(e)}catch(r){q.error("Handing over tag results failed.",{message:r instanceof Error?r.message:String(r)})}}}const u3=4,h3=250;class p3{constructor(e){this._generation=0,this._deps=e,this._queue=new d3({concurrency:u3,flushMs:h3,read:e.read,deliver:r=>{e.deliver(r),this._remember(r)}})}setAccount(e){e!==this._accountId&&(this._drop(),this._accountId=e)}async handleListed(e){if(e.length===0)return;const r=this._generation,s=await(await this._openCache()).get(e.map(a=>lr(a.id,a.rev))).catch(()=>new Map);if(r!==this._generation)return;const n=[],o=[];for(const a of e){const l=s.get(lr(a.id,a.rev));l?n.push({id:a.id,rev:a.rev,outcome:l}):o.push(a)}n.length>0&&this._deps.deliver(n),this._queue.enqueue(o)}prioritize(e){this._queue.prioritize(e)}async prune(e){try{await(await this._openCache()).retain(e)}catch(r){q.warn("Pruning the tag cache failed.",{message:Li(r)})}}stop(){this._drop()}async forget(){const e=this._accountId;if(this._drop(),this._accountId=void 0,!!e)try{await this._deps.deleteCache(e)}catch(r){q.warn("Deleting the tag cache failed.",{message:Li(r)})}}_drop(){this._generation++,this._queue.reset();const e=this._cache;this._cache=void 0,e?.then(r=>r.close())}_openCache(){const e=this._accountId;return e?(this._cache??=this._deps.openCache(e).catch(r=>(q.warn("Tags can't be kept between visits: the browser's storage isn't available.",{message:Li(r)}),cc)),this._cache):Promise.resolve(cc)}async _remember(e){const r=[];for(const{id:i,rev:s,outcome:n}of e)n.status!=="failed"&&r.push([lr(i,s),n]);try{await(await this._openCache()).put(r)}catch(i){q.warn("Saving tags to the cache failed.",{message:Li(i)})}}}function Li(t){return t instanceof Error?t.message:String(t)}const dc=new Set;function f3(t,e){dc.has(t)||(dc.add(t),q.warn("Reading a file's tags failed; the files that fail the same way are not logged again.",{code:t,message:e instanceof Error?e.message:String(e)}))}async function m3(t){try{return await Nv((e,r)=>Ke("dropbox").readRange(t.id,e,r),t.size)}catch(e){const r=sr(e)?e.code:"unexpected";return f3(r,e),r==="auth-revoked"&&w.getState().connection.status==="connected"&&w.dispatch(Xt(r)),{status:"failed",reason:r}}}function uc(t){return t.filter(e=>e.tagStatus==="pending").map(e=>({id:e.id,rev:e.rev,size:e.size}))}function g3(){const t=yt.startListening.withTypes(),e=new p3({openCache:a3,deleteCache:l3,read:m3,deliver:r=>w.dispatch(Vu(r))});e.setAccount(w.getState().connection.account?.accountId),t({actionCreator:nr.fulfilled,effect:r=>e.setAccount(r.payload?.accountId)}),t({actionCreator:Re.fulfilled,effect:r=>e.setAccount(r.payload.accountId)}),t({actionCreator:Nu,effect:(r,i)=>{const{entities:s}=i.getState().library.tracks,n=r.payload.flatMap(o=>s[o.id]??[]);e.handleListed(uc(n))}}),t({actionCreator:jt.fulfilled,effect:(r,i)=>{const s=i.getState();e.prune(new Set(pr(s).map(n=>lr(n.id,n.rev)))),Uu(s).failed>0&&i.dispatch(fo())}}),t({actionCreator:fo,effect:(r,i)=>void e.handleListed(uc(pr(i.getState())))}),t({actionCreator:Mt.pending,effect:r=>e.prioritize(r.meta.arg.trackId)}),t({actionCreator:at.pending,effect:()=>void e.forget()}),t({actionCreator:Xt,effect:()=>e.stop()})}const v3=3,w3=Y([ba,Sr],(t,e)=>{if(!e)return{};const r=t.nodes.get(e.folderKey)?.tracks??[],i=r.findIndex(s=>s.id===e.id);return i===-1?{}:{previous:r[i-1],next:r[i+1]}});function y3(t){const{currentTrackId:e,currentStationRef:r,currentVideoRef:i}=t.player;return e===void 0?r??i:lt(e)}function b3(t){const{context:e}=t.player;if(e)return e.kind==="list"?e.refs:qt(t,e.playlistId)?.entries.map(r=>r.ref)}function Ah(t){const e=y3(t);if(e===void 0)return{};const r=b3(t),i=r?.indexOf(e)??-1;if(r&&i!==-1){const o=a=>pt(t,a).available;return{previous:r.slice(0,i).reverse().find(o),next:r.slice(i+1).find(o)}}const{previous:s,next:n}=w3(t);return{previous:s&&lt(s.id),next:n&&lt(n.id)}}let Ai={};function Ar(t){const e=Ah(t);return(e.previous!==Ai.previous||e.next!==Ai.next)&&(Ai=e),Ai}async function hc(t){const{next:e}=Ar(t),r=e===void 0?void 0:G(e),i=r?.kind==="track"?t.library.tracks.entities[r.id]:void 0;if(i)try{await Ks().resolvePlaybackUrl(i)}catch(s){q.warn("The next track’s link could not be fetched ahead",{reason:s instanceof Error?s.name:String(s)})}}function _3(t,e){return t.player.status==="playing"&&pc(t)!==pc(e)}function pc(t){const{next:e}=Ah(t),r=e===void 0?void 0:G(e),i=r?.kind==="track"?t.library.tracks.entities[r.id]?.rev:void 0;return i===void 0?e:`${e}@${i}`}const Zr=j("player/next",async(t,{getState:e,dispatch:r})=>{const{next:i}=Ar(e());i&&await r(os({ref:i}))}),tn=j("player/previous",async(t,{getState:e,dispatch:r})=>{const i=e(),{previous:s}=Ar(i);if(i.player.currentStationRef){s&&await r(os({ref:s}));return}const{position:n,status:o,currentVideoRef:a}=i.player;if(s&&n<=v3){await r(os({ref:s}));return}if(a){const d=vt();d.seek(0),o==="ended"&&d.play();return}const l=it();l.seek(0),o==="ended"&&await l.play()}),x3="input, textarea, select, button, a, [role=button], [contenteditable], wa-input, wa-slider, wa-button, wa-radio-group";function C3(t){document.addEventListener("keydown",e=>{if(e.key!==" "||e.repeat||!t.hasTrack())return;const r=e.composedPath()[0];r instanceof Element&&r.closest(x3)||(e.preventDefault(),t.toggle())})}const $3={unavailable:"video-unavailable","embedding-blocked":"video-embedding-blocked","playback-failed":"playback-failed"};function k3(){const t=yt.startListening.withTypes(),e=Q1(localStorage),r=()=>w.getState().player.currentVideoRef===void 0;J1({statusChanged:s=>{r()&&w.dispatch($e(s))},positionChanged:s=>{r()&&w.dispatch(Bi(s))},durationChanged:s=>{const{currentTrackId:n}=w.getState().player;n&&w.dispatch(ho({trackId:n,seconds:s}))},volumeChanged:(s,n)=>w.dispatch(Pn({volume:s,muted:n})),failed:()=>{r()&&w.dispatch(En())}},e,{statusChanged:s=>w.dispatch($e(s)),positionChanged:s=>w.dispatch(Bi(s)),durationChanged:s=>w.dispatch($g(s)),failed:s=>w.dispatch(kg($3[s]))}),w.dispatch(Pn(e)),vt().setVolume(e.volume,e.muted),t({actionCreator:Pn,effect:s=>vt().setVolume(s.payload.volume,s.payload.muted)}),t({actionCreator:Ws,effect:(s,n)=>{n.getOriginalState().player.currentVideoRef===ca(s.payload)&&vt().stop()}}),t({matcher:gt(Mt.pending,Lt.pending),effect:()=>vt().stop()});const i={play:()=>void w.dispatch(Mu()),pause:()=>void w.dispatch(Pu()),seekTo:s=>void w.dispatch(as(s)),previous:()=>void w.dispatch(tn()),next:()=>void w.dispatch(Zr())};ql(i),t({matcher:gt($e,ho,as.fulfilled,Xs.fulfilled),effect:()=>C1(w.getState().player)}),C3({hasTrack:()=>Tg(w.getState()),toggle:()=>void w.dispatch(Gs())}),t({actionCreator:$e,effect:(s,n)=>{s.payload==="playing"&&(ql(i),hc(n.getState()))}}),t({predicate:(s,n,o)=>!Bi.match(s)&&_3(n,o),effect:(s,n)=>void hc(n.getState())}),t({actionCreator:$e,effect:(s,n)=>{s.payload==="ended"&&(n.getState().player.currentStationRef?w.dispatch(En()):w.dispatch(Zr()))}}),t({matcher:gt(Lt.pending,$e,po),effect:async(s,n)=>{if(n.cancelActiveListeners(),po.match(s))return;const o=l=>l.player.currentStationRef!==void 0&&l.player.status==="loading";if(!o(n.getState()))return;await n.condition((l,d)=>!o(d),eg)||w.dispatch(En())}}),t({matcher:gt(at.fulfilled,at.rejected,Xt),effect:(s,n)=>{const{currentStationRef:o,currentVideoRef:a}=n.getState().player;!o&&!a&&it().stop(),Ks().clear()}})}const Eh="ms.player.box";function S3(t){return t.getItem(Eh)==="top"?"top":"bottom"}function L3(t,e){t.setItem(Eh,e)}function A3(){const t=yt.startListening.withTypes();w.dispatch(wv(S3(localStorage))),t({actionCreator:yh,effect:e=>L3(localStorage,e.payload)})}const _o="ms.player.resume",E3=5;function T3(t){const{currentTrackId:e,currentStationRef:r,currentVideoRef:i,context:s,status:n,position:o,duration:a}=t,l=e===void 0?r??i:lt(e);if(l===void 0)return;const d=r!==void 0;return{ref:l,...s?{context:s}:{},position:d||n==="ended"?0:o,...!d&&a!==void 0?{duration:a}:{}}}function R3(t,e){return t===void 0||e===void 0?t!==e:t.ref!==e.ref||t.context!==e.context||t.duration!==e.duration||Math.abs(t.position-e.position)>=E3}function Th(t){let e;try{e=JSON.parse(t.getItem(_o)??"null")}catch{return}return M3(e)?e:void 0}function P3(t,e){try{e===void 0?t.removeItem(_o):t.setItem(_o,JSON.stringify(e))}catch(r){q.warn("Where playback stopped could not be saved on this device",{reason:r instanceof Error?r.name:String(r)})}}function M3(t){if(typeof t!="object"||t===null)return!1;const{ref:e,context:r,position:i,duration:s}=t;return typeof e=="string"&&G(e)!==void 0&&typeof i=="number"&&Number.isFinite(i)&&i>=0&&(s===void 0||typeof s=="number"&&Number.isFinite(s)&&s>0)&&(r===void 0||O3(r))}function O3(t){if(typeof t!="object"||t===null)return!1;const e=t;return e.kind==="playlist"?typeof e.playlistId=="string":e.kind==="list"&&Array.isArray(e.refs)&&e.refs.every(r=>typeof r=="string")}function z3(){const t=yt.startListening.withTypes();let e=Th(localStorage);e&&!Rh(w.getState(),e)&&(e=void 0),e&&w.dispatch(Sg(e));const r=s=>{P3(localStorage,s),e=s};t({predicate:(s,n,o)=>n.player!==o.player,effect:(s,n)=>{const{player:o}=n.getState(),a=fc(n.getState());(o.status!==n.getOriginalState().player.status||R3(e,a))&&r(a)}});const i=()=>r(fc(w.getState()));addEventListener("pagehide",i),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&i()})}function Rh(t,e){return!Vr(e.ref)||vg(t,e.ref)}function fc(t){const e=T3(t.player);return e&&Rh(t,e)?e:void 0}const Ph="ms.stations";function I3(t){let e;try{e=JSON.parse(t.getItem(Ph)??"[]")}catch{return[]}return Array.isArray(e)?e.flatMap(r=>{const i=D3(r);return i?[i]:[]}):[]}function F3(t,e){try{t.setItem(Ph,JSON.stringify(e))}catch(r){q.warn("Stations could not be saved on this device",{reason:r instanceof Error?r.name:String(r)})}}const te=t=>typeof t=="string"&&t!=="";function D3(t){if(typeof t!="object"||t===null)return;const{id:e,name:r,streams:i,isHls:s,source:n,directoryId:o,country:a,tags:l,language:d,codec:u,bitrate:p,homepage:v,addedAt:m}=t;if(!(!te(e)||typeof r!="string"||typeof s!="boolean")&&!(!Array.isArray(i)||i.length===0||!i.every(te))&&!(n!=="directory"&&n!=="link")&&!(typeof m!="number"||!Number.isFinite(m)))return{id:e,name:r,streams:i,isHls:s,source:n,...te(o)?{directoryId:o}:{},...te(a)?{country:a}:{},tags:Array.isArray(l)?l.filter(te):[],...te(d)?{language:d}:{},...te(u)?{codec:u}:{},...typeof p=="number"&&p>0?{bitrate:p}:{},...te(v)?{homepage:v}:{},addedAt:m}}function B3(){const t=yt.startListening.withTypes();w.dispatch(hg(I3(localStorage))),t({matcher:gt(uo,ma,ns),effect:(e,r)=>F3(localStorage,r.getState().radio.stations)}),t({actionCreator:ns,effect:(e,r)=>{r.getOriginalState().player.currentStationRef===Ys(e.payload)&&it().stop()}}),t({predicate:(e,r,i)=>r.player.status!==i.player.status&&r.player.currentStationRef!==void 0,effect:(e,r)=>{const i=r.getState(),{player:s,radio:n}=i,o=G(s.currentStationRef??"");o?.kind==="station"&&(s.status==="playing"?r.dispatch(pg(o.id)):s.status==="error"&&!n.played.includes(o.id)&&!ga(i,o.id)&&r.dispatch(Eu(o.id)))}})}const Mh="ms.playlists",N3="ms.favorites";function V3(t){const e=mc(t,Mh);if(e===void 0)return[{...cs(),entries:U3(mc(t,N3))}];const r=[],i=new Set;for(const n of Array.isArray(e)?e:[]){const o=H3(n);!o||i.has(o.id)||(i.add(o.id),r.push(o))}const s=r.find(n=>n.id===ce)??cs();return[s,...r.filter(n=>n!==s)]}function j3(t,e){try{t.setItem(Mh,JSON.stringify(e))}catch(r){q.warn("Playlists could not be saved on this device",{reason:r instanceof Error?r.name:String(r)})}}function U3(t){if(typeof t!="object"||t===null||Array.isArray(t))return[];const e=[];for(const[r,i]of Object.entries(t)){if(typeof i!="object"||i===null)continue;const{addedAt:s}=i;typeof s!="number"||!Number.isFinite(s)||e.push({ref:lt(r),addedAt:s,snapshot:{kind:"track",title:"",subtitle:""}})}return e.sort((r,i)=>i.addedAt-r.addedAt)}function mc(t,e){const r=t.getItem(e);if(r!==null)try{return JSON.parse(r)}catch{return}}function H3(t){if(typeof t!="object"||t===null)return;const{id:e,name:r,createdAt:i,entries:s}=t;if(typeof e!="string"||e===""||typeof i!="number"||!Number.isFinite(i)||e!==ce&&(typeof r!="string"||r.trim()===""))return;const n=new Set,o=[];for(const a of Array.isArray(s)?s:[]){const l=q3(a);!l||n.has(l.ref)||(n.add(l.ref),o.push(l))}return{id:e,name:e===ce?"Favorites":r.trim(),createdAt:i,entries:o}}function q3(t){if(typeof t!="object"||t===null)return;const{ref:e,addedAt:r,snapshot:i}=t;if(typeof e!="string"||G(e)===void 0||typeof r!="number"||!Number.isFinite(r))return;const s=K3(i);return s?{ref:e,addedAt:r,snapshot:s}:void 0}function K3(t){if(typeof t!="object"||t===null)return;const{kind:e,title:r,subtitle:i}=t;if(!(e!=="track"&&e!=="station"&&e!=="video"||typeof r!="string"||typeof i!="string"))return{kind:e,title:r,subtitle:i}}function Y3(){const t=yt.startListening.withTypes();w.dispatch(Xg(V3(localStorage))),t({matcher:gt(Qu,th,eh,rh,Ca,Gl),effect:(e,r)=>j3(localStorage,r.getState().playlists.playlists)}),t({matcher:gt(jt.fulfilled,Vu),effect:(e,r)=>{const i=Qg(r.getState());i.some(({ref:n,snapshot:o})=>r.getState().playlists.playlists.some(a=>a.entries.some(l=>l.ref===n&&(l.snapshot.kind!==o.kind||l.snapshot.title!==o.title||l.snapshot.subtitle!==o.subtitle))))&&r.dispatch(Gl(i))}})}const W3=15,X3=30;class G3{constructor(e){this._events=e}load(e,r,i=W3){this._stopClock(),!(r&&this._session?.itemId===e)&&this._begin(e,i*1e3)}setPlaying(e){const r=this._session;if(r){if(!e){this._stopClock();return}r.finished&&this._begin(r.itemId,r.countAfterMs),this._startClock()}}finish(e){const r=this._session;r&&(this._stopClock(),r.finished=!0,!r.counted&&e!==void 0&&e*1e3<r.countAfterMs&&this._count(r))}reset(){this._stopClock(),this._session=void 0}_begin(e,r){this._session={itemId:e,countAfterMs:r,listenedMs:0,counted:!1,finished:!1},this._events.started(e,Date.now())}_startClock(){const e=this._session;if(!e||e.playingSince!==void 0||(e.playingSince=performance.now(),e.counted))return;const r=Math.max(0,e.countAfterMs-e.listenedMs);e.timer=setTimeout(()=>this._count(e),r)}_stopClock(){const e=this._session;e&&(clearTimeout(e.timer),e.timer=void 0,e.playingSince!==void 0&&(e.listenedMs+=Math.max(0,performance.now()-e.playingSince),e.playingSince=void 0))}_count(e){e!==this._session||e.counted||(e.counted=!0,clearTimeout(e.timer),e.timer=void 0,this._events.counted())}}function J3(){const t=yt.startListening.withTypes();w.dispatch(sv(ev(localStorage)));const e=new G3({started:(r,i)=>w.dispatch(nv({ref:r,startedAt:i})),counted:()=>w.dispatch(Jl())});t({actionCreator:Mt.pending,effect:r=>{const{trackId:i,startAt:s,retry:n}=r.meta.arg;e.load(lt(i),n===!0||s!==void 0)}}),t({predicate:(r,i,s)=>i.player.status!==s.player.status,effect:(r,i)=>{const{status:s,duration:n,currentStationRef:o}=i.getState().player;s==="ended"&&!o?e.finish(n):e.setPlaying(s==="playing")}}),t({actionCreator:Lt.pending,effect:r=>{const{ref:i,retry:s}=r.meta.arg;e.load(i,s===!0,X3)}}),t({actionCreator:Be.pending,effect:r=>{const{ref:i,startAt:s}=r.meta.arg;e.load(i,s!==void 0)}}),t({matcher:gt(at.fulfilled,at.rejected,Xt),effect:(r,i)=>{const{currentStationRef:s,currentVideoRef:n}=i.getState().player;!s&&!n&&e.reset()}}),t({matcher:gt(Jl,$a),effect:()=>rv(localStorage,w.getState().recent.plays)})}const Oh="ms.videos";function Z3(t){let e;try{e=JSON.parse(t.getItem(Oh)??"[]")}catch{return[]}return Array.isArray(e)?e.filter(tw).map(({id:r,title:i,artist:s,channel:n,addedAt:o})=>({id:r,title:i,artist:s,channel:n,addedAt:o})):[]}function Q3(t,e){try{t.setItem(Oh,JSON.stringify(e))}catch(r){q.warn("Videos could not be saved on this device",{reason:r instanceof Error?r.name:String(r)})}}function tw(t){if(typeof t!="object"||t===null)return!1;const{id:e,title:r,artist:i,channel:s,addedAt:n}=t;return typeof e=="string"&&/^[A-Za-z0-9_-]{11}$/.test(e)&&typeof r=="string"&&r!==""&&(i===void 0||typeof i=="string")&&typeof s=="string"&&typeof n=="number"&&Number.isFinite(n)}function ew(){const t=yt.startListening.withTypes();w.dispatch(yg(Z3(localStorage))),t({matcher:gt(wa,Ws),effect:(e,r)=>Q3(localStorage,r.getState().videos.videos)})}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function R(t,e,r){return t?e(t):r?.(t)}class z extends er{createRenderRoot(){return this}}class C{constructor(e,r){this._host=e,this._selector=r,this.value=r(w.getState()),e.addController(this)}hostConnected(){this.value=this._selector(w.getState()),this._unsubscribe=w.subscribe(()=>{const e=this._selector(w.getState());e!==this.value&&(this.value=e,this._host.requestUpdate())})}hostDisconnected(){this._unsubscribe?.(),this._unsubscribe=void 0}}class fr{constructor(e,r){this._handleChange=i=>{this.matches=i.matches,this._host.requestUpdate()},this._host=e,this._list=matchMedia(r),this.matches=this._list.matches,e.addController(this)}hostConnected(){this.matches=this._list.matches,this._list.addEventListener("change",this._handleChange)}hostDisconnected(){this._list.removeEventListener("change",this._handleChange)}}const hi="(max-width: 719px)",rw="(orientation: landscape) and (max-height: 500px)";let gc=0,ds,vc=!1;function iw(t){if(!ds||t.target!==document.documentElement)return;const{clientX:e,clientY:r}=t;ds.skipTransition(),t.stopPropagation();const i=document.elementFromPoint(e,r);i instanceof HTMLElement&&i!==document.documentElement&&i.click()}async function sw(t,e){if(typeof document.startViewTransition!="function"){await e();return}vc||(document.addEventListener("click",iw,!0),vc=!0);const r=document.documentElement,i=++gc;r.dataset.nav=t;const s=document.startViewTransition(e);ds=s;try{await s.finished}finally{i===gc&&(delete r.dataset.nav,ds=void 0)}}const nw=3;async function ow(t){for(let e=0;e<nw;e++){const r=[...t.querySelectorAll("*")].map(i=>i.updateComplete);await Promise.all(r)}}function Ve(t){return c`<p class="ms-empty-state rl-height-fill">${t}</p>`}var aw=Object.defineProperty,lw=Object.getOwnPropertyDescriptor,en=(t,e,r,i)=>{for(var s=i>1?void 0:i?lw(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&aw(e,r,s),s};let cw=0,Qr=class extends z{constructor(){super(...arguments),this.heading="",this._owner=`page-title-${cw+=1}`}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._show()}disconnectedCallback(){super.disconnectedCallback(),w.dispatch(Lv(this._owner))}updated(){this._show()}_show(){w.dispatch(Sv({owner:this._owner,text:this.heading,back:this.back,add:this.add}))}render(){return $}};en([h({attribute:!1})],Qr.prototype,"heading",2);en([h({attribute:!1})],Qr.prototype,"back",2);en([h({attribute:!1})],Qr.prototype,"add",2);Qr=en([E("ms-page-title")],Qr);function wc(t){return t!==void 0&&t!==$}function Kt({title:t,keepTitle:e=!1,back:r,add:i,actions:s,below:n}){const o=e||wc(s);return c`
        ${e?$:c`<ms-page-title .heading=${t} .back=${r} .add=${i}></ms-page-title>`}
        ${R(o||wc(n),()=>c`
            <header class="ms-page-header rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">
                ${R(o,()=>c`
                    <div class="ms-page-bar rl-row rl-nowrap rl-gap-s">
                        ${e?c`<h1 class="ms-page-title rl-text-xl rl-font-bold rl-text-truncate rl-width-fill">${t}</h1>`:c`<span class="rl-width-fill"></span>`}
                        ${s??$}
                    </div>
                `)}
                ${n??$}
            </header>
        `)}
    `}function yc(){w.getState().search.open||(i2(),w.dispatch(xv()))}function us(){w.getState().search.open&&(ai()?history.back():w.dispatch(_h()))}function dw(){w.getState().search.open&&!ai()&&w.dispatch(_h())}const ti=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,uw=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="8 8 224 224" aria-hidden="true"><path d="M166 17.88A112 112 0 1 1 136 9.15V84.62A46 42 0 1 0 166 124Z"></path></svg>`,mr=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>`,hw=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>`,Sa=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"></path></svg>`,La=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"></path></svg>`,pw=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path></svg>`,fw=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"></path></svg>`,rn=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`,Aa=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>`,zh=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"></rect><polygon points="10 9 15 12 10 15 10 9"></polygon></svg>`,mw=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,gw=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>`,vw=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,Ih=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>`,Er=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`,Fh=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,Me=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,de=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`,ww=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`,ei=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,yw=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>`,Dh=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,pi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,bw=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`;var _w=Object.defineProperty,xw=Object.getOwnPropertyDescriptor,sn=(t,e,r,i)=>{for(var s=i>1?void 0:i?xw(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&_w(e,r,s),s};const bc=[{page:"library",label:"Library",icon:rn},{page:"radio",label:"Radio",icon:Aa},{page:"youtube",label:"YouTube",icon:zh},{page:"playlists",label:"Playlists",icon:Er},{page:"player",label:"Player",icon:gw}],Cw={"ms-tab":!0,"rl-column":!0,"rl-align-center":!0,"rl-gap-xs":!0};let ri=class extends z{constructor(){super(...arguments),this.libraryHref=Nr("library"),this.compact=!1,this._playback=new C(this,kr)}_handleClick(t){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;const e=t.target.closest("a[href]");e&&(t.preventDefault(),r2(Ym(e.getAttribute("href")??Ae(Nr("library")))))}render(){return this.compact?c`
                <nav class="ms-tabbar rl-row rl-nowrap" aria-label="Main" @click=${this._handleClick}>
                    ${bc.map(t=>this._renderTab(t))}
                </nav>
            `:c`
                <nav class="ms-rail rl-column rl-align-center rl-gap-m rl-padding-y-m" aria-label="Main" @click=${this._handleClick}>
                    <a class="ms-rail-mark" href=${Ae(this.libraryHref)} aria-label=${ui}>${uw}</a>
                    ${bc.map(t=>this._renderTab(t))}
                </nav>
            `}_renderTab(t){const e=t.page===this.active,r=t.page==="player"&&this._playback.value==="playing";return c`
            <a
                class=${P({...Cw,"rl-width-fill":this.compact,"ms-tab--selected":e})}
                href=${Ae(Nr(t.page,this.libraryHref))}
                aria-current=${H(e?"page":void 0)}
            >
                <span class="ms-tab-icon rl-padding-x-l rl-padding-y-xs rl-radius-2xl">
                    ${t.icon}
                    ${R(r,()=>c`<span class="ms-tab-live" role="img" aria-label="Playing"></span>`)}
                </span>
                <span class="ms-tab-label rl-text-s">${t.label}</span>
            </a>
        `}};sn([h({attribute:!1})],ri.prototype,"active",2);sn([h({attribute:"library-href"})],ri.prototype,"libraryHref",2);sn([h({type:Boolean})],ri.prototype,"compact",2);ri=sn([E("ms-tab-bar")],ri);var $w=Object.getOwnPropertyDescriptor,kw=(t,e,r,i)=>{for(var s=i>1?void 0:i?$w(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=o(s)||s);return s};let _c=class extends z{constructor(){super(...arguments),this._started=!1}connectedCallback(){super.connectedCallback(),!this._started&&(this._started=!0,this._complete())}async _complete(){const t=new URL(Md,window.location.origin);t.search=zd().toString(),await w.dispatch(Re(t.href)),V(ae([]),{replace:!0})}render(){return c`
            <div class="rl-column rl-align-center rl-gap-m rl-padding-y-2xl" role="status">
                <wa-spinner class="ms-page-spinner"></wa-spinner>
                <span class="ms-text-muted">Finishing the Dropbox connection…</span>
            </div>
        `}};_c=kw([E("ms-auth-callback")],_c);var Sw=Object.getOwnPropertyDescriptor,Lw=(t,e,r,i)=>{for(var s=i>1?void 0:i?Sw(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=o(s)||s);return s};const Aw={"not-configured":"The Dropbox app key is missing from this build.","access-denied":"Dropbox access wasn’t granted. Connect again whenever you’re ready.","state-mismatch":"That Dropbox sign-in didn’t start in this tab, or it was already used. Connect again.","missing-code":"Dropbox sent the browser back without a sign-in code. Connect again.","token-exchange-failed":"Dropbox didn’t accept the sign-in. Connect again.","auth-revoked":`${ui} no longer has access to your Dropbox. Connect again.`,"missing-scope":"The Dropbox app is missing a permission. Enable files.metadata.read and files.content.read in the App Console, then connect again.","rate-limited":"Dropbox is busy right now. Try again in a minute.",network:"Couldn’t reach Dropbox. Check your connection and try again.",unexpected:"Something went wrong talking to Dropbox. Try again."};function Bh(t){return Aw[t]}let xc=class extends z{constructor(){super(...arguments),this._status=new C(this,Gt),this._error=new C(this,gu)}_handleConnect(){w.dispatch(ss())}render(){const t=this._status.value==="error"?this._error.value:void 0;return c`
            <div class="rl-column rl-gap-l">
                ${R(!1,()=>c`
                    <div class="ms-notice rl-column rl-gap-xs rl-padding-m rl-radius-m" role="status">
                        <strong>Dropbox app key missing</strong>
                        <span class="rl-text-m">
                            Set <code>VITE_DROPBOX_APP_KEY</code> in <code>apps/music/.env.local</code>, then restart <code>pnpm dev</code>.
                        </span>
                    </div>
                `)}

                ${R(t,e=>c`
                    <div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">
                        ${Bh(e)}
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
                        ${ui} can only see its own folder in your Dropbox (Apps › ${Pe}).
                    </p>
                </div>
            </div>
        `}};xc=Lw([E("ms-connect-actions")],xc);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Cc=(t,e,r)=>{const i=new Map;for(let s=e;s<=r;s++)i.set(t[s],s);return i},Jt=Ss(class extends Ls{constructor(t){if(super(t),t.type!==It.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,r){let i;r===void 0?r=e:e!==void 0&&(i=e);const s=[],n=[];let o=0;for(const a of t)s[o]=i?i(a,o):o,n[o]=r(a,o),o++;return{values:n,keys:s}}render(t,e,r){return this.dt(t,e,r).values}update(t,[e,r,i]){const s=bf(t),{values:n,keys:o}=this.dt(e,r,i);if(!Array.isArray(s))return this.ut=o,n;const a=this.ut??=[],l=[];let d,u,p=0,v=s.length-1,m=0,g=n.length-1;for(;p<=v&&m<=g;)if(s[p]===null)p++;else if(s[v]===null)v--;else if(a[p]===o[m])l[m]=xe(s[p],n[m]),p++,m++;else if(a[v]===o[g])l[g]=xe(s[v],n[g]),v--,g--;else if(a[p]===o[g])l[g]=xe(s[p],n[g]),zr(t,l[g+1],s[p]),p++,g--;else if(a[v]===o[m])l[m]=xe(s[v],n[m]),zr(t,s[p],s[v]),v--,m++;else if(d===void 0&&(d=Cc(o,m,g),u=Cc(a,p,v)),d.has(a[p]))if(d.has(a[v])){const y=u.get(o[m]),b=y!==void 0?s[y]:null;if(b===null){const _=zr(t,s[p]);xe(_,n[m]),l[m]=_}else l[m]=xe(b,n[m]),zr(t,s[p],b),s[y]=null;m++}else hn(s[v]),v--;else hn(s[p]),p++;for(;m<=g;){const y=zr(t,l[g+1]);xe(y,n[m]),l[m++]=y}for(;p<=v;){const y=s[p++];y!==null&&hn(y)}return this.ut=o,pd(t,l),dt}}),$c=8,Ew=1e3;function Tw({count:t,rowHeight:e,scrollTop:r,viewportHeight:i}){const s=i||Ew,n=Math.min(r,Math.max(0,t*e-s));return{first:Math.max(0,Math.floor(n/e)-$c),end:Math.min(t,Math.ceil((n+s)/e)+$c)}}class Nh{constructor(e,r){this.scrollTop=0,this.height=0,this._host=e,this._shape=r,e.addController(this)}hostDisconnected(){this._observer?.disconnect(),this._observer=void 0}get range(){return this._rangeAt(this.scrollTop)}attach(e){this._observer&&this._scroller===e||(this._observer?.disconnect(),this._scroller=e,this._observer=new ResizeObserver(()=>this._measure()),this._observer.observe(e),this.height=e.clientHeight)}handleScroll(){const e=this.range;this.scrollTop=this._scroller?.scrollTop??0;const r=this.range;(e.first!==r.first||e.end!==r.end)&&this._host.requestUpdate()}_rangeAt(e){return Tw({...this._shape(),scrollTop:e,viewportHeight:this.height})}_measure(){const e=this._scroller?.clientHeight??0;e!==this.height&&(this.height=e,this._host.requestUpdate())}}function Tt(t){if(t===void 0||!Number.isFinite(t)||t<0)return"–";const e=Math.floor(t),r=Math.floor(e/3600),i=Math.floor(e%3600/60),s=String(e%60).padStart(2,"0");return r>0?`${r}:${String(i).padStart(2,"0")}:${s}`:`${i}:${s}`}const kc="ms.library.scroll",Rw=200;class Pw{constructor(e){this._storage=e}get(e){return this._load().get(e)}set(e,r){const i=this._load();for(i.delete(e),r>0&&i.set(e,Math.round(r));i.size>Rw;)i.delete(i.keys().next().value);this._save(i)}_load(){if(this._positions)return this._positions;this._positions=new Map;try{const e=JSON.parse(this._storage.getItem(kc)??"{}");if(e&&typeof e=="object")for(const[r,i]of Object.entries(e))typeof i=="number"&&Number.isFinite(i)&&i>0&&this._positions.set(r,i)}catch(e){if(!(e instanceof SyntaxError)&&!(e instanceof DOMException))throw e;q.warn("Couldn’t read the remembered scroll positions",{error:e})}return this._positions}_save(e){try{this._storage.setItem(kc,JSON.stringify(Object.fromEntries(e)))}catch(r){if(!(r instanceof DOMException))throw r;q.warn("Couldn’t save the remembered scroll positions",{error:r})}}}function Ea(t,e={}){const{currentTrackId:r,status:i}=w.getState().player;t===r&&i!=="error"||w.dispatch(Mt({trackId:t,context:e.context??null})),e.stay||V("/player")}var Mw=Object.defineProperty,Ow=Object.getOwnPropertyDescriptor,fi=(t,e,r,i)=>{for(var s=i>1?void 0:i?Ow(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Mw(e,r,s),s};let gr=class extends z{constructor(){super(...arguments),this.ref="",this.label="",this.show="both",this._favorites=new C(this,ah)}_handleHeart(){w.dispatch(nh(this.ref))}_handleMenu(){w.dispatch(wt({kind:"item-menu",ref:this.ref,playlistId:this.playlistId}))}render(){const t=this._favorites.value.has(this.ref);return c`
            <span class="ms-item-actions rl-row rl-nowrap rl-gap-xs">
                ${R(this.show!=="more",()=>c`
                    <button
                        class=${P({"ms-icon-btn":!0,"ms-row-heart":!0,"ms-row-heart--on":t})}
                        aria-pressed=${t?"true":"false"}
                        aria-label=${t?`Remove ${this.label} from favorites`:`Add ${this.label} to favorites`}
                        @click=${this._handleHeart}
                    >${t?pi:Dh}</button>
                `)}
                ${R(this.show!=="heart",()=>c`
                    <button class="ms-icon-btn ms-row-more" aria-label="More actions for ${this.label}" @click=${this._handleMenu}>${Ih}</button>
                `)}
            </span>
        `}};fi([h()],gr.prototype,"ref",2);fi([h({attribute:"playlist-id"})],gr.prototype,"playlistId",2);fi([h()],gr.prototype,"label",2);fi([h()],gr.prototype,"show",2);gr=fi([E("ms-item-actions")],gr);var zw=Object.defineProperty,Iw=Object.getOwnPropertyDescriptor,we=(t,e,r,i)=>{for(var s=i>1?void 0:i?Iw(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&zw(e,r,s),s};const In={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},Sc=new Pw(sessionStorage),Lc={regular:44,compact:56};function Fw(t){switch(t.kind){case"folder":return`folder:${t.folder.key}`;case"track":return`track:${t.track.id}`;case"heading":return`heading:${t.key}`}}function Dw(t){return t.trackNo===void 0?"":String(t.trackNo).padStart(2,"0")}function Bw(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"track":"tracks"}`}let Yt=class extends z{constructor(){super(...arguments),this.rows=[],this.compact=!1,this.viewKey="",this.remember=!1,this.stay=!1,this._currentId=new C(this,ya),this._status=new C(this,kr),this._viewport=new Nh(this,()=>({count:this.rows.length,rowHeight:this._rowHeight}))}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){!t.has("viewKey")&&!t.has("remember")||(this._saveScroll(),this._shown={key:this.viewKey,remember:this.remember},this._viewport.scrollTop=this.remember?Sc.get(this.viewKey)??0:0)}updated(t){const e=this._scroller;e&&(this._viewport.attach(e),(t.has("viewKey")||t.has("remember"))&&(e.scrollTop=this._viewport.scrollTop),this.reveal!==void 0&&(t.has("reveal")||t.has("viewKey"))&&this._revealCurrent(e))}_revealCurrent(t){const e=this.rows.findIndex(n=>n.kind==="track"&&n.track.id===this.reveal);if(e===-1)return;const r=this._rowHeight,i=e*r,s=t.clientHeight;i>=t.scrollTop&&i+r<=t.scrollTop+s||(t.scrollTop=Math.max(0,i-(s-r)/2),this._viewport.handleScroll())}_saveScroll(){this._shown?.remember&&this._scroller&&Sc.set(this._shown.key,this._scroller.scrollTop)}get _rowHeight(){return this.compact?Lc.compact:Lc.regular}_handleScroll(){this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const r=e.closest(".ms-row");if(r)if(r.dataset.href){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;t.preventDefault(),V(r.dataset.href,{dive:!0})}else r.dataset.track&&Ea(r.dataset.track,{stay:this.stay})}_renderRow(t,e,r,i){switch(t.kind){case"folder":return this._renderFolder(t.folder,e);case"track":return this._renderTrack(t.track,e,t.track.id===r,i);case"heading":return this._renderHeading(t,e)}}_renderHeading(t,e){return c`
            <div class=${P({...In,"ms-row--heading":!0})} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length}>
                <span class="ms-row-heading rl-text-truncate">${t.title}</span>
                ${t.detail?c`<span class="rl-text-m ms-text-muted">${t.detail}</span>`:$}
            </div>
        `}_renderFolder(t,e){const r=ae(t.path);return c`
            <div class=${P(In)} data-href=${r} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon">${rn}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Ae(r)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${Bw(t.trackCount,this.compact)}
                    <span class="ms-row-icon">${de}</span>
                </span>
            </div>
        `}_renderTrack(t,e,r,i){const s=r?c`<span class=${P({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${ti}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${mr}</span>`,n=c`<ms-item-actions show="more" .ref=${lt(t.id)} label=${t.title}></ms-item-actions>`,o=P({...In,"ms-row--current":r}),a={posinset:e,setsize:this.rows.length};return this.compact?c`
                <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${r?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead">${s}</span>
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${t.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[t.artist,Tt(t.durationSec)].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${n}
                </div>
            `:c`
            <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${r?"true":$}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead rl-row rl-nowrap rl-gap-s">
                        ${s}
                        <span class="ms-row-number rl-text-m ms-text-muted">${Dw(t)}</span>
                    </span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${t.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${t.artist??"–"}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-time rl-text-m ms-text-muted">${Tt(t.durationSec)}</span>
                    ${n}
                </div>
            </div>
        `}render(){const t=this._currentId.value,e=this._status.value==="playing",r=this._rowHeight,{first:i,end:s}=this._viewport.range,n=this.rows.slice(i,s);return c`
            <div
                class=${P({"ms-folder-view":!0,"ms-rows--compact":this.compact,"rl-column":!0})}
                style=${et({"--ms-row-h":`${r}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${et({height:`${this.rows.length*r}px`})}>
                        <div class="ms-row-window" role="list" style=${et({transform:`translateY(${i*r}px)`})}>
                            ${Jt(n,Fw,(o,a)=>this._renderRow(o,i+a+1,t,e))}
                        </div>
                    </div>
                </div>
            </div>
        `}};we([h({attribute:!1})],Yt.prototype,"rows",2);we([h({type:Boolean})],Yt.prototype,"compact",2);we([h({attribute:"view-key"})],Yt.prototype,"viewKey",2);we([h({type:Boolean})],Yt.prototype,"remember",2);we([h({type:Boolean})],Yt.prototype,"stay",2);we([h()],Yt.prototype,"reveal",2);we([N(".ms-row-scroller")],Yt.prototype,"_scroller",2);Yt=we([E("ms-folder-view")],Yt);var Nw=Object.getOwnPropertyDescriptor,Vw=(t,e,r,i)=>{for(var s=i>1?void 0:i?Nw(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=o(s)||s);return s};const jw={network:"Couldn’t reach Dropbox to list your music. Check your connection.","rate-limited":"Dropbox is busy right now. Try again in a minute."},Uw={"missing-scope":"Reading tags needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again."};let Ac=class extends z{constructor(){super(...arguments),this._scan=new C(this,Js),this._tags=new C(this,Uu),this._tagError=new C(this,Og)}_handleRefresh(){w.dispatch(jt())}_handleRetryTags(){w.dispatch(fo())}render(){return c`${this._renderScan()}${this._renderTags(this._tags.value)}`}_renderScan(){const t=this._scan.value;return t.status==="scanning"?c`
                <div class="rl-row rl-gap-s rl-padding-x-m rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Listing your ${Pe} folder… ${t.listed.toLocaleString()} MP3s so far
                </div>
            `:t.status==="error"?c`
                <div class="ms-notice ms-notice--danger rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="alert">
                    <span>${(t.error&&jw[t.error])??"Something went wrong listing your music."}</span>
                    <wa-button size="s" @click=${this._handleRefresh}>Try again</wa-button>
                </div>
            `:$}_renderTags(t){if(t.pending>0)return c`
                <div class="rl-row rl-gap-s rl-padding-x-m rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Reading tags ${(t.total-t.pending).toLocaleString()} / ${t.total.toLocaleString()}
                </div>
            `;if(t.failed>0){const e=this._tagError.value,r=e&&Uw[e],i=`${t.failed.toLocaleString()} ${t.failed===1?"file":"files"}`;return c`
                <div class="ms-notice rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="status">
                    <span>${r??`Couldn’t read the tags of ${i}. Their names come from the file names.`}</span>
                    ${r?$:c`<wa-button size="s" @click=${this._handleRetryTags}>Try again</wa-button>`}
                </div>
            `}return $}};Ac=Vw([E("ms-scan-status")],Ac);var Hw=Object.defineProperty,qw=Object.getOwnPropertyDescriptor,Ta=(t,e,r,i)=>{for(var s=i>1?void 0:i?qw(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Hw(e,r,s),s};let hs=class extends z{constructor(){super(...arguments),this.folder=[],this.embedded=!1,this._index=new C(this,ba),this._total=new C(this,Mg),this._scan=new C(this,Js),this._connection=new C(this,Gt),this._compact=new fr(this,hi)}connectedCallback(){super.connectedCallback(),this._connection.value==="connected"&&w.dispatch(Jr())}updated(){this._connection.value==="connected"&&w.dispatch(Jr());const t=Ul(this.folder),e=this._index.value;this._scan.value.status!=="done"||!t||e.nodes.has(t)||V(ae(f1(e,t).path),{replace:!0,dive:Fd()})}_handleRefresh(){w.dispatch(jt())}render(){if(this._scan.value.status==="done"&&this._total.value===0)return this._renderEmpty();const t=Ul(this.folder),e=this._index.value.nodes.get(t),r=this._compact.matches;return c`
            <div class="ms-library rl-column">
                ${R(!this.embedded,()=>this._renderHeader(e,r))}
                <ms-scan-status></ms-scan-status>
                <ms-folder-view class="rl-height-fill" .rows=${this._rows(e)} ?compact=${r} view-key=${t} remember></ms-folder-view>
            </div>
        `}_rows(t){return t?[...t.folders.map(e=>({kind:"folder",folder:e})),...t.tracks.map(e=>({kind:"track",track:e}))]:[]}_renderHeader(t,e){const r=this.folder.length===0,i=t?.path??this.folder,s=i.at(-1)??"Dropbox",n=i.at(-2)??"Dropbox";return Kt({back:r?void 0:{label:n,path:ae(this.folder.slice(0,-1))},title:s,below:R(!e&&i.length>1,()=>c`<p class="rl-text-m rl-text-truncate ms-text-muted">${i.join(" › ")}</p>`)})}_renderEmpty(){return c`
            <section class="rl-column rl-gap-l rl-width-m rl-center-self rl-padding-x-l rl-padding-y-2xl">
                <h1 class="rl-text-xl rl-font-bold">Your ${Pe} folder is ready</h1>
                <p class="ms-text-muted">
                    Put MP3s in <strong>Dropbox › Apps › ${Pe}</strong> (the folder Dropbox created for ${ui}),
                    in whatever folders you like, then refresh.
                </p>
                <ul class="rl-column rl-gap-xs ms-text-muted ms-empty-list">
                    <li>On the Dropbox website: open the folder and drag files in, or use Upload.</li>
                    <li>Already in your Dropbox: select the files, then ⋯ › Copy or Move to Apps › ${Pe}.</li>
                    <li>With the Dropbox app on this Mac: drag them into the folder in Finder.</li>
                </ul>
                <div>
                    <wa-button variant="brand" @click=${this._handleRefresh}>Refresh</wa-button>
                </div>
            </section>
        `}};Ta([h({attribute:!1})],hs.prototype,"folder",2);Ta([h({type:Boolean})],hs.prototype,"embedded",2);hs=Ta([E("ms-dropbox-source")],hs);var Kw=Object.defineProperty,Yw=Object.getOwnPropertyDescriptor,Vh=(t,e,r,i)=>{for(var s=i>1?void 0:i?Yw(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Kw(e,r,s),s};let xo=class extends z{constructor(){super(...arguments),this.route={page:"library"},this._connection=new C(this,Gt),this._error=new C(this,gu)}updated(){this.route.source===void 0&&this._connection.value==="connected"&&V(ae([]),{replace:!0})}render(){const{route:t}=this,r=!(this._connection.value==="connected")||t.source===void 0||t.folder.length===0;return c`
            <div class="ms-library rl-column">
                ${R(r,()=>Kt({title:"Library",add:{label:"+ Add music",sheet:"add-source"}}))}
                ${this._renderBody(t,r)}
            </div>
        `}_renderBody(t,e){const r=this._connection.value;return r==="connected"&&t.source==="dropbox"?c`<ms-dropbox-source class="rl-height-fill" .folder=${t.folder} ?embedded=${e}></ms-dropbox-source>`:r==="restoring"||r==="connected"?c`
                <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
                    <wa-spinner class="ms-page-spinner"></wa-spinner>
                </div>
            `:this._renderNotConnected()}_renderNotConnected(){const t=this._connection.value==="error"?this._error.value:void 0;return c`
            <div class="rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                ${R(t,e=>c`
                    <div class="ms-notice ms-notice--danger ms-radio-notice rl-padding-m rl-radius-m" role="alert">${Bh(e)}</div>
                `)}
                ${Ve("No music in your library")}
            </div>
        `}};Vh([h({attribute:!1})],xo.prototype,"route",2);xo=Vh([E("ms-library-page")],xo);const Ww={"invalid-url":"That isn’t a web link. Paste the stream’s address, starting with http:// or https://.","playlist-unreadable":"Couldn’t open this playlist file: its server doesn’t let other sites read it. Open the link yourself and paste the stream address from inside it.","playlist-empty":"This playlist file doesn’t name a stream.",insecure:"This stream only works over plain http://, which browsers block on a secure page like this one, so it can’t be added. Look for an https:// address for the station.",unplayable:"Couldn’t play this stream here. It may be offline, in a format this browser can’t play, or not a stream at all."},Xw="Couldn’t connect to this station. It may be offline, or its stream may not play in this browser. Press play to try again.";function jh(t){switch(t.status){case"error":return"Couldn’t connect to this station";case"loading":return t.stationReconnects>0?"Reconnecting…":"Connecting…";default:return"Live radio"}}function Ra(t){switch(t){case"checking":return"Checking that it plays here…";case"failed":return"Doesn’t play here";default:return}}var Gw=Object.defineProperty,Jw=Object.getOwnPropertyDescriptor,Uh=(t,e,r,i)=>{for(var s=i>1?void 0:i?Jw(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Gw(e,r,s),s};let Co=class extends z{constructor(){super(...arguments),this.large=!1,this._status=new C(this,kr)}_handleClick(){w.dispatch(Gs())}render(){const t=this._status.value,e=t==="playing";return c`
            <button class="ms-play-btn" @click=${this._handleClick} aria-label=${e?"Pause":"Play"}>
                ${t==="loading"?c`<wa-spinner></wa-spinner>`:e?hw:mr}
            </button>
        `}};Uh([h({type:Boolean,reflect:!0})],Co.prototype,"large",2);Co=Uh([E("ms-play-button")],Co);var Zw=Object.defineProperty,Qw=Object.getOwnPropertyDescriptor,Pa=(t,e,r,i)=>{for(var s=i>1?void 0:i?Qw(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Zw(e,r,s),s};let ps=class extends z{constructor(){super(...arguments),this._player=new C(this,$r)}_handleInput(t){this._dragPosition=t.target.value}_handleCommit(t){const e=t.target.value;this._dragPosition=void 0,w.dispatch(as(e))}render(){const t=this._player.value,e=t.duration??this.fallbackDuration,r=this._dragPosition??t.position;return c`
            <div class="rl-row rl-nowrap rl-gap-m">
                <span class="ms-player-time rl-text-s ms-text-muted">${Tt(r)}</span>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <wa-slider
                        class="ms-progress rl-width-fill"
                        label="Seek"
                        min="0"
                        max=${e??0}
                        step="0.1"
                        .value=${r}
                        .valueFormatter=${Tt}
                        ?disabled=${!e}
                        @input=${this._handleInput}
                        @change=${this._handleCommit}
                    ></wa-slider>
                    <span class="ms-player-time rl-text-s ms-text-muted">${Tt(e)}</span>
                </div>
            </div>
        `}};Pa([h({type:Number})],ps.prototype,"fallbackDuration",2);Pa([D()],ps.prototype,"_dragPosition",2);ps=Pa([E("ms-seek-bar")],ps);var ty=Object.defineProperty,ey=Object.getOwnPropertyDescriptor,Tr=(t,e,r,i)=>{for(var s=i>1?void 0:i?ey(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&ty(e,r,s),s};let je=class extends z{constructor(){super(...arguments),this.seed="",this.station=!1,this.video=!1,this._failed=!1}willUpdate(t){t.has("icon")&&(this._failed=!1)}_handleError(){this._failed=!0}render(){const t=this.video&&this.icon&&!this._failed?c`<img class="ms-cover-img" src=${this.icon} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" @error=${this._handleError}>`:void 0;return c`
            <span class="ms-cover-tile rl-frame" style=${et({"--cover-hue":String(ig(this.seed))})} aria-hidden="true">
                ${t??(this.station?Aa:this.video?zh:ti)}
            </span>
        `}};Tr([h()],je.prototype,"seed",2);Tr([h({type:Boolean})],je.prototype,"station",2);Tr([h({type:Boolean})],je.prototype,"video",2);Tr([h()],je.prototype,"icon",2);Tr([D()],je.prototype,"_failed",2);je=Tr([E("ms-cover-tile")],je);var ry=Object.defineProperty,iy=Object.getOwnPropertyDescriptor,Hh=(t,e,r,i)=>{for(var s=i>1?void 0:i?iy(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&ry(e,r,s),s};const sy=4,ny=200;function oy(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}let $o=class extends z{constructor(){super(...arguments),this._now=new C(this,ve),this._player=new C(this,$r),this._order=new C(this,Ar)}updated(){if(!this.isConnected)return;const t=this._videoFrame??void 0;t!==this._docked&&(this._docked&&ar().undock(this._docked),this._docked=t,t&&ar().dock(t))}disconnectedCallback(){super.disconnectedCallback(),this._docked&&ar().undock(this._docked),this._docked=void 0}_handleOpen(){V(Nr("player"))}_handleClose(){w.dispatch(vh())}_handlePrevious(){w.dispatch(tn())}_handleNext(){w.dispatch(Zr())}_handlePointerDown(t){!t.isPrimary||t.button!==0||t.target.closest("button")||(t.currentTarget.setPointerCapture(t.pointerId),this._drag={pointerId:t.pointerId,x:t.clientX,y:t.clientY,from:this.getBoundingClientRect(),moved:!1})}_handlePointerMove(t){const e=this._drag;if(e?.pointerId!==t.pointerId)return;const r=t.clientX-e.x,i=t.clientY-e.y;if(!e.moved&&Math.hypot(r,i)<sy)return;e.moved=!0;const{from:s}=e,n=Math.min(Math.max(r,-s.left),window.innerWidth-s.right),o=Math.min(Math.max(i,-s.top),window.innerHeight-s.bottom);this.style.transform=`translate(${n}px, ${o}px)`}_handlePointerUp(t){const e=this._drag;if(e?.pointerId!==t.pointerId||(this._drag=void 0,!e.moved))return;const r=this.getBoundingClientRect();this.style.removeProperty("transform");const i=(this.parentElement??document.documentElement).getBoundingClientRect(),s=r.top+r.height/2<i.top+i.height/2?"top":"bottom";w.dispatch(yh(s)),this._settle(r)}_settle(t){window.matchMedia("(prefers-reduced-motion: reduce)").matches||requestAnimationFrame(()=>{const e=this.getBoundingClientRect(),r=`translate(${t.left-e.left}px, ${t.top-e.top}px)`;this.animate([{transform:r},{transform:"none"}],{duration:ny,easing:"cubic-bezier(0.2, 0, 0, 1)"})})}render(){const t=this._now.value;if(!t)return $;const e=oy(t),r=t.kind==="video"&&this._player.value.status==="error";return c`
            <section class="ms-box rl-column" aria-label="Now playing">
                <div
                    class="ms-box-strip rl-row rl-nowrap rl-gap-xs"
                    @pointerdown=${this._handlePointerDown}
                    @pointermove=${this._handlePointerMove}
                    @pointerup=${this._handlePointerUp}
                    @pointercancel=${this._handlePointerUp}
                >
                    ${r?c`<span class="ms-box-title ms-box-error rl-text-s rl-font-bold rl-text-truncate rl-width-fill" role="alert" title=${e}>Couldn’t play this video</span>`:c`<span class="ms-box-title rl-text-s rl-font-bold rl-text-truncate rl-width-fill" title=${e}>${e}</span>`}
                    <button class="ms-icon-btn ms-box-btn" aria-label="Open the Player" title="Open the Player" @click=${this._handleOpen}>${bw}</button>
                    <button class="ms-icon-btn ms-box-btn" aria-label="Pause and close" title="Pause and close" @click=${this._handleClose}>${Me}</button>
                </div>
                <div class="ms-box-frame">${this._renderFrame(t)}</div>
            </section>
        `}_renderFrame(t){switch(t.kind){case"track":{const{track:e}=t,r=this._player.value.status==="error";return this._renderFile(lt(e.id),e.title,e.album??e.folder,[e.artist??e.folder.slice(e.folder.lastIndexOf("/")+1),r?void 0:da(e)],r?"Couldn’t play this track":void 0,e.durationSec)}case"station":return this._renderStation(t.station.ref,t.station.name,t.station.subtitle);case"video":return this._renderVideo(t.video.thumbnail)}}_renderFile(t,e,r,i,s,n){const{next:o}=this._order.value;return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" .seed=${r}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        ${i.filter(Boolean).map(a=>c`<span class="rl-text-s rl-text-truncate ms-text-muted">${a}</span>`)}
                        ${R(s,()=>c`<span class="rl-text-s rl-text-truncate ms-box-error" role="alert">${s}</span>`)}
                    </div>
                </div>
                <ms-seek-bar class="ms-box-seek" .fallbackDuration=${n}></ms-seek-bar>
                <div class="rl-row rl-nowrap rl-justify-center rl-gap-s">
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handlePrevious} aria-label="Previous track">${Sa}</button>
                    <ms-play-button></ms-play-button>
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handleNext} ?disabled=${!o} aria-label="Next track">${La}</button>
                </div>
                ${this._renderActions(t,e)}
            </div>
        `}_renderStation(t,e,r){const i=this._player.value,s=i.status==="error";return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" station .seed=${e}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        <span class="rl-row rl-nowrap rl-gap-xs">
                            ${R(i.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class=${s?"rl-text-s rl-text-truncate ms-box-error":"rl-text-s rl-text-truncate ms-text-muted"} role=${s?"alert":"status"}>${jh(i)}</span>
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
                ${R(e==="idle"||e==="error",()=>c`
                    <img class="ms-box-thumb" src=${t} alt="" decoding="async" referrerpolicy="no-referrer" @error=${this._handleThumbError}>
                    <div class="ms-box-video-play rl-row rl-justify-center"><ms-play-button large></ms-play-button></div>
                `)}
            </div>
        `}_handleThumbError(t){t.target.hidden=!0}_renderActions(t,e){return c`
            <div class="rl-row rl-nowrap rl-justify-between">
                <ms-item-actions show="heart" .ref=${t} label=${e}></ms-item-actions>
                <ms-item-actions show="more" .ref=${t} label=${e}></ms-item-actions>
            </div>
        `}};Hh([N(".ms-box-video")],$o.prototype,"_videoFrame",2);$o=Hh([E("ms-player-box")],$o);function qh(t,e,r){return c`
        <p role="alert">Clear all your recent plays? This can’t be undone.</p>
        <div class="rl-row rl-gap-m">
            <wa-button size=${r} @click=${t}>Cancel</wa-button>
            <wa-button size=${r} variant="danger" @click=${e}>Clear recent plays</wa-button>
        </div>
    `}const ay={"playback-failed":"Couldn’t play this file. It may be damaged or not really an MP3.","missing-scope":"Playing needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again.",network:"Couldn’t reach Dropbox. Check your connection, then press play.","rate-limited":"Dropbox is busy right now. Press play again in a minute."},ly={"video-unavailable":"This video isn’t available any more. It may have been removed or made private.","video-embedding-blocked":"This video’s owner doesn’t allow it to play outside YouTube. You can still open it there.","playback-failed":"Couldn’t play this video. YouTube’s player may be blocked or offline. Press play to try again."},Kh="Something went wrong. Press play to try again.";function Yh(t,e,r){return c`
        <div class="rl-row rl-nowrap rl-justify-between">
            <ms-item-actions class="ms-now-actions" show="heart" .ref=${e} label=${r}></ms-item-actions>
            ${t}
            <ms-item-actions class="ms-now-actions" show="more" .ref=${e} label=${r}></ms-item-actions>
        </div>
    `}var cy=Object.getOwnPropertyDescriptor,dy=(t,e,r,i)=>{for(var s=i>1?void 0:i?cy(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=o(s)||s);return s};let Ec=class extends z{constructor(){super(...arguments),this._player=new C(this,$r)}_handleVolumeInput(t){w.dispatch(_g(t.target.value))}_handleMute(){w.dispatch(xg())}render(){const t=this._player.value,e=t.muted||t.volume===0;return c`
            <div class="ms-player-volume rl-row rl-nowrap rl-gap-s">
                <button class="ms-icon-btn" @click=${this._handleMute} aria-label=${e?"Unmute":"Mute"}>
                    ${e?fw:pw}
                </button>
                <wa-slider
                    class="ms-volume rl-width-fill"
                    label="Volume"
                    min="0"
                    max="1"
                    step="0.01"
                    .value=${t.muted?0:t.volume}
                    .valueFormatter=${uy}
                    @input=${this._handleVolumeInput}
                ></wa-slider>
            </div>
        `}};Ec=dy([E("ms-volume-control")],Ec);function uy(t){return`${Math.round(t*100)}%`}var hy=Object.defineProperty,py=Object.getOwnPropertyDescriptor,Ma=(t,e,r,i)=>{for(var s=i>1?void 0:i?py(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&hy(e,r,s),s};const fy={"ms-now":!0,"rl-column":!0,"rl-gap-l":!0},my={"rl-row":!0,"rl-nowrap":!0,"rl-gap-xl":!0};let fs=class extends z{constructor(){super(...arguments),this.compact=!1,this._player=new C(this,$r),this._track=new C(this,Sr),this._order=new C(this,Ar)}_handleSeekInput(t){this._dragPosition=t.target.value}_handleSeekCommit(t){const e=t.target.value;this._dragPosition=void 0,w.dispatch(as(e))}_handlePrevious(){w.dispatch(tn())}_handleNext(){w.dispatch(Zr())}_handleOpenFolder(){const t=this._track.value?.folder;V(ae(t?t.split("/"):[]))}render(){const t=this._track.value;if(!t)return $;const e=this._player.value,r=e.status==="error"?ay[e.error??"playback-failed"]??Kh:void 0;return c`
            <section class=${P({...fy,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="rl-row rl-nowrap rl-gap-l">
                    <ms-cover-tile class="ms-cover" .seed=${t.album??t.folder}></ms-cover-tile>
                    <div class="ms-now-text rl-column rl-width-fill rl-gap-xs">
                        <div class="rl-row rl-nowrap rl-gap-s">
                            <h2 class="ms-now-title rl-text-l rl-font-bold rl-width-fill">${t.title}</h2>
                            ${R(!this.compact,()=>c`<ms-item-actions class="ms-now-actions" .ref=${lt(t.id)} label=${t.title}></ms-item-actions>`)}
                        </div>
                        ${this.compact?[t.artist,da(t)].filter(Boolean).map(i=>c`<p class="rl-text-truncate ms-text-muted">${i}</p>`):c`<p class="rl-text-truncate ms-text-muted">${ua(t)}</p>`}
                        ${this.compact?$:this._renderFolderLink(t.folder)}
                        ${this.compact?$:this._renderTransport()}
                    </div>
                </div>
                ${r?c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${r}</div>`:$}
                ${this._renderSeek(t.durationSec)}
                ${R(this.compact,()=>Yh(this._renderTransport(),lt(t.id),t.title))}
            </section>
        `}_renderFolderLink(t){return c`
            <button class="ms-now-folder rl-row rl-nowrap rl-gap-xs rl-text-m" @click=${this._handleOpenFolder}>
                ${rn}
                <span class="rl-text-truncate rl-width-fill">${t?t.split("/").join(" › "):"Library"}</span>
            </button>
        `}_renderTransport(){const{next:t}=this._order.value;return c`
            <div class="ms-transport rl-row rl-nowrap rl-gap-l">
                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} aria-label="Previous track">${Sa}</button>
                <ms-play-button large></ms-play-button>
                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!t} aria-label="Next track">${La}</button>
            </div>
        `}_renderSeek(t){const e=this._player.value,r=e.duration??t,i=this._dragPosition??e.position;return c`
            <div class=${P(this.compact?{"rl-column":!0}:my)}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-player-time rl-text-s ms-text-muted">${Tt(i)}</span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <wa-slider
                            class="ms-progress rl-width-fill"
                            label="Seek"
                            min="0"
                            max=${r??0}
                            step="0.1"
                            .value=${i}
                            .valueFormatter=${Tt}
                            ?disabled=${!r}
                            @input=${this._handleSeekInput}
                            @change=${this._handleSeekCommit}
                        ></wa-slider>
                        <span class="ms-player-time rl-text-s ms-text-muted">${Tt(r)}</span>
                    </div>
                </div>
                ${this.compact?$:c`<ms-volume-control></ms-volume-control>`}
            </div>
        `}};Ma([h({type:Boolean})],fs.prototype,"compact",2);Ma([D()],fs.prototype,"_dragPosition",2);fs=Ma([E("ms-now-playing")],fs);const gy=["folder","artist","channel","similar","playlists","favorites","recent"],Wh={track:["folder","artist","playlists","favorites","recent"],video:["channel","playlists","favorites","recent"],station:["similar","playlists","favorites","recent"]};function Tc(t){return Wh[t]}function Rc(t,e){const r=Wh[e];return r.includes(t)?t:r[0]}const Xh="ms.sense.tab",Pc="folder";function vy(t){return gy.some(e=>e===t)}function wy(t){try{const e=t.getItem(Xh);return vy(e)?e:Pc}catch{return Pc}}function yy(t,e){try{t.setItem(Xh,e)}catch{}}function by(t){const{tracks:e,videos:r,stations:i}=Hu(t);return e+r>0&&i>0}function ko(t,e){return e==="all"?t.entries:t.entries.filter(r=>r.snapshot.kind==="station"==(e==="station"))}function So(t,e){return e==="all"?{kind:"playlist",playlistId:t.id}:{kind:"list",refs:ko(t,e).map(r=>r.ref)}}function _y(t,e){return t.find(e)}function Mc(t){if(t.available)switch(t.kind){case"track":return ae(t.track.folder?t.track.folder.split("/"):[]);case"video":return yl();case"station":return re({view:"home"})}switch(G(t.ref)?.kind){case"video":return yl();case"station":return re({view:"home"});default:return}}function Gh(t){switch(t){case"not-connected":return"Dropbox is not connected";case"loading":return"Loading your library…";case"load-failed":return"Couldn’t load your library";case"not-in-library":return"No longer in your library";case"station-removed":return"Station removed";case"video-removed":return"Video removed"}}function Oa(t,e={}){const{currentStationRef:r,status:i}=w.getState().player;t===r&&(i==="playing"||i==="loading")?e.stay||V("/player"):w.dispatch(Lt({ref:t,context:e.context??null}))}function Jh(t,e={}){const{currentVideoRef:r,status:i}=w.getState().player;t===r&&i!=="error"||w.dispatch(Be({ref:t,context:e.context??null})),e.stay||V("/player")}var xy=Object.defineProperty,Cy=Object.getOwnPropertyDescriptor,Ye=(t,e,r,i)=>{for(var s=i>1?void 0:i?Cy(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&xy(e,r,s),s};function $y(t){const e=G(t)?.kind;return e==="station"||e==="video"?e:"track"}const ky={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},Oc={regular:52,compact:60},nn=Y([t=>t.library.tracks.entities,t=>t.library.scan.status,t=>t.connection.status,t=>t.radio.stations,t=>t.radio.found,t=>t.radio.failed,t=>t.radio.checking,Cr],(...t)=>t);let ue=class extends z{constructor(){super(...arguments),this.items=[],this.compact=!1,this.stay=!1,this.search=!1,this._inputs=new C(this,nn),this._currentTrackId=new C(this,ya),this._currentStationRef=new C(this,Iu),this._currentVideoRef=new C(this,Eg),this._status=new C(this,kr)}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const r=e.closest(".ms-row")?.dataset.ref;if(!r)return;const i=w.getState(),s=pt(i,r);if(e.closest(".ms-row-go")){const a=Mc(s);a&&V(a,{reveal:r});return}if(!s.available)return;const n=this.context===void 0?{kind:"list",refs:this.items.map(a=>a.ref)}:this.context??void 0,o=this.stay||this.search;s.kind==="track"?Ea(s.track.id,{stay:o,context:n}):s.kind==="video"?Jh(r,{stay:o,context:n}):Oa(r,{stay:o,context:n})}render(){this._inputs.value;const t=w.getState(),e=this.compact?Oc.compact:Oc.regular;return c`
            <div
                class=${P({"ms-item-list":!0,"ms-rows--compact":this.compact})}
                style=${et({"--ms-row-h":`${e}px`})}
                role="list"
                @click=${this._handleClick}
            >
                ${Jt(this.items,r=>r.ref,r=>this._renderRow(r,pt(t,r.ref)))}
            </div>
        `}_renderRow(t,e){const r=e.available?e.kind:t.snapshot?.kind??$y(t.ref),i=e.available&&this._isCurrent(e),s=i&&this._status.value==="playing";let n,o,a;return e.available?e.kind==="track"?(n=e.track.title,o=this.compact?[e.track.artist,Tt(e.track.durationSec)].filter(Boolean).join(" · "):e.track.artist??"–",a=this.compact?void 0:Tt(e.track.durationSec)):e.kind==="video"?(n=e.video.title,o=e.video.subtitle):(n=e.station.name,o=Ra(va(w.getState(),e.station.id))??e.station.subtitle):(n=t.snapshot?.title||(r==="station"?"A station":"A track"),o=Gh(e.reason)),c`
            <div
                class=${P({...ky,"ms-row--current":i,"ms-row--unavailable":!e.available})}
                data-ref=${t.ref}
                role="listitem"
                aria-current=${i?"true":$}
                aria-disabled=${e.available?$:"true"}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    ${this._renderLead(e,r,i,s,n)}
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
                            ${R(a,l=>c`<span class="ms-row-time rl-text-m ms-text-muted">${l}</span>`)}
                            <ms-item-actions show="more" .ref=${t.ref} label=${n} playlist-id=${this.playlistId??$}></ms-item-actions>
                        </div>
                    `}
            </div>
        `}_renderSearchActions(t,e){return c`
            <div class="ms-row-actions rl-row rl-nowrap rl-gap-xs">
                <button class="ms-icon-btn ms-row-play" aria-label="Play ${e}" ?disabled=${!t.available}>${mr}</button>
                <button class="ms-icon-btn ms-row-go" aria-label="Show where ${e} is" ?disabled=${Mc(t)===void 0}>${de}</button>
            </div>
        `}_isCurrent(t){switch(t.kind){case"track":return t.track.id===this._currentTrackId.value;case"station":return t.ref===this._currentStationRef.value;case"video":return t.ref===this._currentVideoRef.value}}_renderLead(t,e,r,i,s){if(e==="video"){const o=t.available&&t.kind==="video"?t.video:void 0;return c`
                <span class="ms-row-lead">
                    <ms-cover-tile
                        class=${P({"ms-row-cover":!0,"ms-now-icon--playing":i})}
                        video
                        .seed=${s}
                        .icon=${o?.thumbnail}
                    ></ms-cover-tile>
                </span>
            `}if(e==="station")return c`
                <span class="ms-row-lead">
                    <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":i})} station .seed=${s}></ms-cover-tile>
                </span>
            `;const n=r?c`<span class=${P({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${ti}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${t.available&&!this.search?mr:ti}</span>`;return c`<span class="ms-row-lead">${n}</span>`}};Ye([h({attribute:!1})],ue.prototype,"items",2);Ye([h({type:Boolean})],ue.prototype,"compact",2);Ye([h({type:Boolean})],ue.prototype,"stay",2);Ye([h({type:Boolean})],ue.prototype,"search",2);Ye([h({attribute:!1})],ue.prototype,"context",2);Ye([h({attribute:"playlist-id"})],ue.prototype,"playlistId",2);ue=Ye([E("ms-item-list")],ue);const Sy=new Intl.Collator(void 0,{sensitivity:"base"});function Ly(t,e){const r=new Set(t.tags);return e.filter(i=>i.ref!==t.ref).map(i=>({other:i,shared:i.tags.filter(s=>r.has(s)).length,sameCountry:t.country!==void 0&&i.country===t.country})).filter(({shared:i,sameCountry:s})=>i>0||s).sort((i,s)=>s.shared-i.shared||Number(s.sameCountry)-Number(i.sameCountry)||Sy.compare(i.other.name,s.other.name)).map(({other:i})=>i)}function Lo(t){const[e]=t.tags,{country:r}=t;if(!(e===void 0&&r===void 0))return{...e===void 0?{}:{genre:e},...r===void 0?{}:{country:r}}}var Ay=Object.defineProperty,Ey=Object.getOwnPropertyDescriptor,Rr=(t,e,r,i)=>{for(var s=i>1?void 0:i?Ey(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Ay(e,r,s),s};const Ty={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},zc={regular:52,compact:60},Ry=t=>t.radio;let Ue=class extends z{constructor(){super(...arguments),this.stations=[],this.compact=!1,this.stay=!1,this.results=!1,this._currentRef=new C(this,Iu),this._status=new C(this,kr),this._notes=new C(this,Ry)}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const r=e.closest(".ms-row")?.dataset.ref;r&&Oa(r,{stay:this.stay,context:this.context??{kind:"list",refs:this.stations.map(i=>i.ref)}})}render(){const t=this.compact?zc.compact:zc.regular;return c`
            <div
                class=${P({"ms-station-list":!0,"ms-rows--compact":this.compact})}
                style=${et({"--ms-row-h":`${t}px`})}
                role="list"
                @click=${this._handleClick}
            >
                ${Jt(this.stations,e=>e.ref,e=>this._renderRow(e))}
            </div>
        `}_detail(t){this._notes.value;const e=Ra(va(w.getState(),t.id));return e||(this.results?[t.kept?"In your stations":void 0,t.subtitle,t.format].filter(Boolean).join(" · "):t.subtitle)}_renderRow(t){const e=t.ref===this._currentRef.value,r=e&&this._status.value==="playing",i=this._detail(t);return c`
            <div
                class=${P({...Ty,"ms-row--current":e})}
                data-ref=${t.ref}
                title=${t.name}
                role="listitem"
                aria-current=${e?"true":$}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":r})} station .seed=${t.name}></ms-cover-tile>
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
        `}};Rr([h({attribute:!1})],Ue.prototype,"stations",2);Rr([h({type:Boolean})],Ue.prototype,"compact",2);Rr([h({type:Boolean})],Ue.prototype,"stay",2);Rr([h({attribute:!1})],Ue.prototype,"context",2);Rr([h({type:Boolean})],Ue.prototype,"results",2);Ue=Rr([E("ms-station-list")],Ue);var Py=Object.defineProperty,My=Object.getOwnPropertyDescriptor,on=(t,e,r,i)=>{for(var s=i>1?void 0:i?My(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Py(e,r,s),s};let ii=class extends z{constructor(){super(...arguments),this.ref="",this.compact=!1,this.sheet=!1,this._kept=new C(this,di)}_handleListClick(t){const e=t.target;this.sheet&&e.closest(".ms-row")&&!e.closest("ms-item-actions")&&w.dispatch(se())}_handleFindMore(){const t=Gr(w.getState(),this.ref),e=t&&Lo(t);e&&(this.sheet&&w.dispatch(se()),V(re({view:"stations",filter:e}),{dive:!0}))}render(){this._kept.value;const t=Gr(w.getState(),this.ref);if(!t||!Lo(t))return c`<p class="ms-text-muted rl-padding-x-m">A station added by its link has no genre or country to find others by.</p>`;const e=Ly(t,this._kept.value);return c`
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
                        <span class="ms-row-icon">${ei}</span>
                        <span class="ms-row-main rl-text-truncate rl-width-fill">Find more online</span>
                        <span class="ms-row-icon ms-text-muted">${de}</span>
                    </button>
                </div>
            </div>
        `}};on([h()],ii.prototype,"ref",2);on([h({type:Boolean})],ii.prototype,"compact",2);on([h({type:Boolean})],ii.prototype,"sheet",2);ii=on([E("ms-more-like-this")],ii);const Oy=1440*60*1e3,zy=6;function Iy(t,e){const r=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()),i=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((i-r)/Oy)}function Fy(t,e,r){const i=new Date(t),s=new Date(e),n=Iy(i,s);if(n<=0)return i.toLocaleTimeString(r,{hour:"2-digit",minute:"2-digit"});if(n===1)return"Yesterday";if(n<=zy)return i.toLocaleDateString(r,{weekday:"short"});const o=i.getFullYear()===s.getFullYear();return i.toLocaleDateString(r,o?{day:"numeric",month:"short"}:{day:"numeric",month:"short",year:"numeric"})}var Dy=Object.defineProperty,By=Object.getOwnPropertyDescriptor,We=(t,e,r,i)=>{for(var s=i>1?void 0:i?By(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Dy(e,r,s),s};const Fn={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},Ic={regular:44,compact:56},Ny=4;let he=class extends z{constructor(){super(),this.rows=[],this.compact=!1,this.viewKey="",this.stay=!1,this._atEnd=!0,this._status=new C(this,kr),this._viewport=new Nh(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._viewport.scrollTop=Number.POSITIVE_INFINITY}willUpdate(t){t.has("viewKey")&&(this._atEnd=!0,this._viewport.scrollTop=Number.POSITIVE_INFINITY)}updated(){const t=this._scroller;t&&(this._viewport.attach(t),this._atEnd&&(t.scrollTop=t.scrollHeight))}get _rowHeight(){return this.compact?Ic.compact:Ic.regular}_handleScroll(){this._viewport.handleScroll();const t=this._scroller;t&&(this._atEnd=t.scrollHeight-t.scrollTop-t.clientHeight<=Ny)}_handleLatest(){this._atEnd=!0,this._scroller&&(this._scroller.scrollTop=this._scroller.scrollHeight)}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const r=e.closest(".ms-row"),{track:i,ref:s}=r?.dataset??{};i?Ea(i,{stay:this.stay}):s&&G(s)?.kind==="video"?Jh(s,{stay:this.stay}):s&&Oa(s,{stay:this.stay})}_renderRow(t,e,r,i){const s=Fy(t.playedAt,r);if(t.kind==="station")return this._renderStation(t,t.station,e,s,i);if(t.kind==="video")return this._renderVideo(t,t.video,e,s,i);const{track:n}=t,o=t.current?c`<span class=${P({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${ti}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${mr}</span>`,a=c`<ms-item-actions show="more" .ref=${lt(n.id)} label=${n.title}></ms-item-actions>`,l=P({...Fn,"ms-row--current":t.current});return this.compact?c`
                <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead">${o}</span>
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${n.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[n.artist,s].filter(Boolean).join(" · ")}</span>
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
                    <span class="ms-row-when rl-text-m ms-text-muted">${s}</span>
                    ${a}
                </div>
            </div>
        `}_renderStation(t,e,r,i,s){const n=P({...Fn,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&s})} station .seed=${e.name}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.name}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${r} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
            <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${r} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
        `}_renderVideo(t,e,r,i,s){const n=P({...Fn,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&s})} video .seed=${e.title} .icon=${e.thumbnail}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.title}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${r} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
            <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${r} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
        `}render(){const t=this._status.value==="playing",e=this._rowHeight,{first:r,end:i}=this._viewport.range,s=Date.now();return c`
            <div class=${P({"ms-recent-list":!0,"ms-rows--compact":this.compact,"rl-column":!0})} style=${et({"--ms-row-h":`${e}px`})}>
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${et({height:`${this.rows.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${et({transform:`translateY(${r*e}px)`})}>
                            ${Jt(this.rows.slice(r,i),n=>n.key,(n,o)=>this._renderRow(n,r+o+1,s,t))}
                        </div>
                    </div>
                </div>
                ${this._atEnd?$:c`
                    <button class="ms-latest-btn rl-row rl-nowrap rl-gap-xs" @click=${this._handleLatest}>
                        ${yw}
                        Latest
                    </button>
                `}
            </div>
        `}};We([h({attribute:!1})],he.prototype,"rows",2);We([h({type:Boolean})],he.prototype,"compact",2);We([h({attribute:"view-key"})],he.prototype,"viewKey",2);We([h({type:Boolean})],he.prototype,"stay",2);We([D()],he.prototype,"_atEnd",2);We([N(".ms-row-scroller")],he.prototype,"_scroller",2);he=We([E("ms-recent-list")],he);var Vy=Object.defineProperty,jy=Object.getOwnPropertyDescriptor,Pr=(t,e,r,i)=>{for(var s=i>1?void 0:i?jy(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Vy(e,r,s),s};const Uy={folder:{label:"This folder",short:"Folder"},artist:{label:"Artist",short:"Artist"},channel:{label:"Channel",short:"Channel"},similar:{label:"More like this",short:"More like this"},playlists:{label:"Playlists",short:"Lists"},favorites:{label:"Favorites",short:"Favs"},recent:{label:"Recent",short:"Recent"}},Fc=t=>t.map(e=>({kind:"track",track:e}));function Hy(t){return`${t.toLocaleString()} ${t===1?"track":"tracks"}`}function Zh(t){return t.by==="artist"?`by ${t.label}`:`from ${t.label}`}function qy(t){return t?t.by==="stations"?"No favorite stations yet":`No favorites ${Zh(t)} yet`:"No favorites yet"}function Ky(t){return!t||t.by==="stations"?"Nothing played yet":`Nothing ${Zh(t)} played yet`}let He=class extends z{constructor(){super(...arguments),this.compact=!1,this._tab=wy(sessionStorage),this._favoritesScope="narrowed",this._recentScope="all",this._confirmingClear=!1,this._now=new C(this,ve),this._siblings=new C(this,dv),this._albums=new C(this,uv),this._channel=new C(this,hv),this._playlists=new C(this,pv),this._favorites=new C(this,gh),this._narrowedFavorites=new C(this,gv),this._favoritesNarrowing=new C(this,mh),this._recent=new C(this,ka),this._narrowedRecent=new C(this,mv),this._recentNarrowing=new C(this,fh),this._stored=new C(this,uh),this._awaitsListing=new C(this,dh)}_select(t){this._tab=t,yy(sessionStorage,t)}_handleKeydown(t){const e=this._now.value;if(!e)return;const r=Tc(e.kind),i=r.indexOf(Rc(this._tab,e.kind)),s=t.key==="ArrowRight"?i+1:t.key==="ArrowLeft"?i-1:t.key==="Home"?0:t.key==="End"?r.length-1:void 0;s!==void 0&&(t.preventDefault(),this._select(r[(s+r.length)%r.length]),this.updateComplete.then(()=>this.querySelector("[role=tab][aria-selected=true]")?.focus()))}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){w.dispatch($a()),this._confirmingClear=!1}render(){const t=this._now.value;if(!t)return $;const e=Rc(this._tab,t.kind);return c`
            <div class="ms-sense rl-column">
                <div class="ms-sense-strip rl-row rl-nowrap rl-gap-xs" role="tablist" aria-label="What to play next" @keydown=${this._handleKeydown}>
                    ${Tc(t.kind).map(r=>this._renderTab(r,r===e,t))}
                </div>
                <div class="ms-sense-panel rl-column rl-height-fill" role="tabpanel" id="ms-sense-panel" aria-labelledby="ms-sense-tab-${e}">
                    ${this._renderPanel(e,t)}
                </div>
            </div>
        `}_renderTab(t,e,r){const i=Uy[t],s=t==="artist"&&r.kind==="track"?r.track.artist:t==="channel"&&r.kind==="video"?r.video.channel:void 0,n=s&&!this.compact?s:this.compact?i.short:i.label;return c`
            <button
                class=${P({"ms-sense-tab":!0,"ms-sense-tab--selected":e})}
                role="tab"
                id="ms-sense-tab-${t}"
                aria-selected=${e?"true":"false"}
                aria-controls="ms-sense-panel"
                tabindex=${e?"0":"-1"}
                @click=${()=>this._select(t)}
            ><span class="rl-text-truncate">${n}</span></button>
        `}_renderPanel(t,e){switch(t){case"folder":return e.kind==="track"?this._renderFolder(e.track):$;case"artist":return e.kind==="track"?this._renderArtist(e.track):$;case"channel":return e.kind==="video"?this._renderChannel(e.video.channel):$;case"similar":return this._renderSimilar(e);case"playlists":return this._renderPlaylists();case"favorites":return this._renderFavorites();case"recent":return this._renderRecent()}}_renderTrackList(t,e,r){return c`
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
        `}_renderFolder(t){return this._renderTrackList(Fc(this._siblings.value),`sense/folder/${t.folderKey}`,t)}_renderArtist(t){const e=this._albums.value;if(e.length===0)return this._renderEmpty("No artist known for this track","A file named “Artist - Title” gives its artist. Reading the tags will find more.");const r=e.flatMap(i=>[{kind:"heading",key:i.key,title:[i.year,i.name].filter(s=>s!==void 0).join(" · "),detail:Hy(i.tracks.length)},...Fc(i.tracks)]);return this._renderTrackList(r,`sense/artist/${t.artist?.toLowerCase()??""}`,t)}_renderChannel(t){const e=this._channel.value;return e.length===0?this._renderEmpty(`No other videos from ${t}`,"Videos you add from this channel show up here."):this._renderItems(e.map(r=>({ref:r.ref})))}_renderSimilar(t){return t.kind!=="station"?$:c`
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
                                <span class="ms-text-muted">${_a(e)}</span>
                            </h3>
                            <ms-item-list
                                .items=${e.entries}
                                .context=${So(e,"all")}
                                playlist-id=${e.id}
                                ?compact=${this.compact}
                                stay
                            ></ms-item-list>
                        </section>
                    `)}
                </div>
            </div>
        `}_renderFavorites(){const t=this._favoritesNarrowing.value,e=t?this._favoritesScope:"all",r=t?this._renderChips(t,e,["narrowed","all"],"All favorites",n=>{this._favoritesScope=n}):$,i=e==="narrowed"?this._narrowedFavorites.value:this._favorites.value,s=i.length>0?this._renderItems(i):this._renderEmpty(qy(e==="narrowed"?t:void 0),"Tap the heart to add one.");return c`
            ${R(t,()=>c`<div class="ms-chips rl-row rl-gap-s rl-padding-x-m rl-padding-y-s">${r}</div>`)}
            ${s}
        `}_renderRecent(){const t=this._recentNarrowing.value,e=t?this._recentScope:"all",r=e==="narrowed"?this._narrowedRecent.value:this._recent.value,i=this._stored.value>0,s=this._awaitsListing.value,n=r.length>0?c`<ms-recent-list class="rl-height-fill" .rows=${r} ?compact=${this.compact} view-key=${e==="all"?"all":t?.label??""} stay></ms-recent-list>`:s?$:this._renderEmpty(Ky(e==="narrowed"?t:void 0),"What you play shows up here once you’ve listened for 15 seconds, or 30 to a station.");let o=$;return this._confirmingClear&&i?o=c`<div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">${qh(this._handleCancelClear,this._handleClear,"s")}</div>`:(t||i)&&(o=c`
                <div class="ms-chips rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-s">
                    <div class="rl-row rl-gap-s rl-width-fill">
                        ${t?this._renderChips(t,e,["all","narrowed"],"All recent",a=>{this._recentScope=a}):$}
                    </div>
                    ${R(i,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                </div>
            `),c`${o}${R(s,()=>c`<ms-scan-status></ms-scan-status>`)}${n}`}_renderChips(t,e,r,i,s){const n={narrowed:t.label,all:i};return c`
            <div class="rl-row rl-gap-s" role="radiogroup">
                ${r.map(o=>c`
                    <button
                        class=${P({"ms-chip":!0,"ms-chip--on":o===e})}
                        role="radio"
                        aria-checked=${o===e?"true":"false"}
                        @click=${()=>s(o)}
                    ><span class="rl-text-truncate">${n[o]}</span></button>
                `)}
            </div>
        `}};Pr([h({type:Boolean})],He.prototype,"compact",2);Pr([D()],He.prototype,"_tab",2);Pr([D()],He.prototype,"_favoritesScope",2);Pr([D()],He.prototype,"_recentScope",2);Pr([D()],He.prototype,"_confirmingClear",2);He=Pr([E("ms-sense-tabs")],He);var Yy=Object.defineProperty,Wy=Object.getOwnPropertyDescriptor,Qh=(t,e,r,i)=>{for(var s=i>1?void 0:i?Wy(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Yy(e,r,s),s};const Xy={"ms-now":!0,"rl-column":!0,"rl-gap-l":!0};let Ao=class extends z{constructor(){super(...arguments),this.compact=!1,this._player=new C(this,$r),this._station=new C(this,Fu),this._order=new C(this,Ar)}_handlePrevious(){w.dispatch(tn())}_handleNext(){w.dispatch(Zr())}render(){const t=this._station.value;if(!t)return $;const e=this._player.value,r=e.status==="playing";return c`
            <section class=${P({...Xy,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="rl-row rl-nowrap rl-gap-l">
                    <ms-cover-tile class="ms-cover" station .seed=${t.name}></ms-cover-tile>
                    <div class="ms-now-text rl-column rl-width-fill rl-gap-xs">
                        <div class="rl-row rl-nowrap rl-gap-s">
                            <h2 class="ms-now-title rl-text-l rl-font-bold rl-width-fill">${t.name}</h2>
                            ${R(!this.compact,()=>c`<ms-item-actions class="ms-now-actions" .ref=${t.ref} label=${t.name}></ms-item-actions>`)}
                        </div>
                        <p class="rl-row rl-nowrap rl-gap-s">
                            ${r?c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`:$}
                            <span class="rl-text-truncate ms-text-muted" role="status">${jh(e)}</span>
                        </p>
                        <p class="rl-text-m rl-text-truncate ms-text-muted">${t.subtitle}</p>
                        ${this.compact?$:this._renderControls()}
                    </div>
                </div>
                ${e.status==="error"?c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${Xw}</div>`:$}
                ${R(this.compact,()=>Yh(this._renderTransport(),t.ref,t.name))}
            </section>
        `}_renderControls(){return c`
            <div class="rl-row rl-nowrap rl-gap-xl">
                ${this._renderTransport()}
                <ms-volume-control></ms-volume-control>
            </div>
        `}_renderTransport(){const{previous:t,next:e}=this._order.value;return c`
            <div class="ms-transport rl-row rl-nowrap rl-gap-l">
                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} ?disabled=${!t} aria-label="Previous station">${Sa}</button>
                <ms-play-button large></ms-play-button>
                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!e} aria-label="Next station">${La}</button>
            </div>
        `}};Qh([h({type:Boolean})],Ao.prototype,"compact",2);Ao=Qh([E("ms-station-now-playing")],Ao);var Gy=Object.defineProperty,Jy=Object.getOwnPropertyDescriptor,tp=(t,e,r,i)=>{for(var s=i>1?void 0:i?Jy(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Gy(e,r,s),s};let Eo=class extends z{constructor(){super(...arguments),this._player=new C(this,$r),this._video=new C(this,Du)}updated(){this._stage&&this.isConnected&&ar().dock(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._stage&&ar().undock(this._stage)}render(){const t=this._video.value;if(!t)return $;const e=this._player.value,r=e.status==="error"?ly[e.error??"playback-failed"]??Kh:void 0;return c`
            <section class="ms-now ms-now-video rl-column rl-gap-s" aria-label="Now playing">
                <div class="ms-video-stage rl-frame" role="img" aria-label="The video, ${t.title}"></div>
                <div class="rl-row rl-nowrap rl-gap-s">
                    ${R(e.status==="idle"||e.status==="error",()=>c`<ms-play-button></ms-play-button>`)}
                    <h2 class="ms-now-video-title rl-text-m rl-text-truncate rl-width-fill">
                        <span class="rl-font-bold">${t.title}</span>
                        <span class="ms-text-muted"> · ${t.artist??t.channel}</span>
                    </h2>
                    <ms-item-actions class="ms-now-actions" .ref=${t.ref} label=${t.title}></ms-item-actions>
                </div>
                ${r?c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${r}</div>`:$}
            </section>
        `}};tp([N(".ms-video-stage")],Eo.prototype,"_stage",2);Eo=tp([E("ms-video-now-playing")],Eo);var Zy=Object.defineProperty,Qy=Object.getOwnPropertyDescriptor,ep=(t,e,r,i)=>{for(var s=i>1?void 0:i?Qy(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Zy(e,r,s),s};let To=class extends z{constructor(){super(...arguments),this._now=new C(this,ve),this._recent=new C(this,ka),this._awaitsListing=new C(this,dh),this._stored=new C(this,uh),this._awaitingLibrary=new C(this,Ag),this._connection=new C(this,Gt),this._compact=new fr(this,hi),this._sideBySide=new fr(this,rw),this._confirmingClear=!1}updated(){this._connection.value==="connected"&&w.dispatch(Jr())}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){w.dispatch($a()),this._confirmingClear=!1}render(){const t=this._now.value;return c`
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
        `}_renderTop(t,e){switch(t.kind){case"track":return c`<ms-now-playing ?compact=${e}></ms-now-playing>`;case"video":return c`<ms-video-now-playing></ms-video-now-playing>`;case"station":return c`<ms-station-now-playing ?compact=${e}></ms-station-now-playing>`}}_renderLoading(){return c`<p class="ms-text-muted rl-text-center rl-padding-y-2xl" role="status">Loading your library…</p>`}_renderNothing(){const t=this._recent.value,e=this._awaitsListing.value,r=this._stored.value>0;return t.length===0&&!e?c`<div class="rl-column rl-height-fill">${Ve("Nothing playing")}</div>`:c`
            <div class="ms-player-body rl-column rl-gap-m rl-padding-y-m rl-height-fill">
                <p class="ms-text-muted rl-text-center rl-padding-x-m rl-padding-y-l">Nothing playing</p>
                <section class="ms-player-recent rl-column rl-height-fill" aria-labelledby="ms-player-recent">
                    <div class="rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-xs">
                        <h2 id="ms-player-recent" class="ms-section-title rl-width-fill rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">Recent</h2>
                        ${R(r&&!this._confirmingClear,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                    </div>
                    ${R(r&&this._confirmingClear,()=>c`
                        <div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">${qh(this._handleCancelClear,this._handleClear,"s")}</div>
                    `)}
                    ${R(e,()=>c`<ms-scan-status></ms-scan-status>`)}
                    ${R(t.length>0,()=>c`<ms-recent-list class="rl-height-fill" .rows=${t} ?compact=${this._compact.matches} stay></ms-recent-list>`)}
                </section>
            </div>
        `}};ep([D()],To.prototype,"_confirmingClear",2);To=ep([E("ms-player-page")],To);var t4=Object.defineProperty,e4=Object.getOwnPropertyDescriptor,za=(t,e,r,i)=>{for(var s=i>1?void 0:i?e4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&t4(e,r,s),s};const r4=[{value:"all",label:"All"},{value:"music",label:"Music"},{value:"station",label:"Radio"}];let ms=class extends z{constructor(){super(...arguments),this._filter="all",this._playlists=new C(this,Lr),this._inputs=new C(this,nn),this._connection=new C(this,Gt),this._compact=new fr(this,hi)}willUpdate(t){t.has("playlistId")&&(this._filter="all")}updated(){this._connection.value==="connected"&&w.dispatch(Jr())}_handleOpen(t){const e=t.currentTarget.dataset.playlist;e&&V(Ee(e),{dive:!0})}_handleBack(){Xo(Ee())}_handleMenu(){this.playlistId&&w.dispatch(wt({kind:"playlist-menu",playlistId:this.playlistId}))}_handleConnect(){w.dispatch(wt({kind:"add-source"}))}_handleFilter(t){const e=t.currentTarget.dataset.filter;(e==="all"||e==="music"||e==="station")&&(this._filter=e)}_handlePlay(){const t=qt(w.getState(),this.playlistId);if(!t)return;const e=ko(t,this._filter).map(i=>i.ref),r=_y(e,i=>pt(w.getState(),i).available);r&&(w.dispatch(os({ref:r,context:So(t,this._filter)})),V("/player"))}render(){if(this.playlistId===void 0)return this._renderList();const t=this._playlists.value.find(e=>e.id===this.playlistId);return t?this._renderPlaylist(t):this._renderMissing()}_renderList(){const t=this._playlists.value,e=t.length===1;return c`
            <div class="ms-playlists rl-column">
                ${Kt({title:"Playlists",add:{label:"+ New playlist",sheet:"new-playlist"}})}
                <div class="rl-column rl-gap-0 rl-height-fill rl-scroll">
                    <div class="ms-nav-list" role="list">
                        ${Jt(t,r=>r.id,r=>this._renderRow(r))}
                    </div>
                    ${R(e,()=>Ve("No playlists"))}
                </div>
            </div>
        `}_renderRow(t){const e=Ht(t),r=t.entries.length;return c`
            <button class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-playlist=${t.id} @click=${this._handleOpen}>
                <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class=${P({"ms-row-lead":!0,"ms-row-icon":!0,"ms-row-heart--on":e})}>${e?pi:Er}</span>
                    <span class="ms-row-main rl-text-truncate rl-width-fill">${t.name}</span>
                </span>
                <span class="ms-playlist-count ms-text-muted" aria-label="${r.toLocaleString()} ${r===1?"item":"items"}">${r.toLocaleString()}</span>
                <span class="ms-row-icon">${de}</span>
            </button>
        `}_renderPlaylist(t){this._inputs.value;const e=Ht(t),r=by(t),i=r?this._filter:"all",s=ko(t,i),n=w.getState(),o=s.some(d=>pt(n,d.ref).available),a=s.some(d=>{const u=pt(n,d.ref);return!u.available&&u.reason==="not-connected"}),l=Kt({back:{label:"Playlists",path:Ee()},title:t.name,actions:R(!e,()=>c`<button class="ms-icon-btn" aria-label="Actions for ${t.name}" @click=${this._handleMenu}>${Ih}</button>`)});return t.entries.length===0?c`
                <div class="ms-playlists rl-column">
                    ${l}
                    <div class="rl-column rl-height-fill rl-scroll">${Ve(e?"No favorites":"Nothing in this playlist")}</div>
                </div>
            `:c`
            <div class="ms-playlists rl-column">
                ${l}
                <div class="rl-height-fill rl-scroll">
                    <div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">
                        <p class="rl-text-m ms-text-muted">${_a(t)}</p>
                        ${R(r,()=>c`
                            <div class="ms-chips rl-row rl-nowrap rl-gap-s" role="group" aria-label="Show">
                                ${r4.map(({value:d,label:u})=>c`
                                    <button class=${P({"ms-chip":!0,"ms-chip--on":d===i})} data-filter=${d} aria-pressed=${d===i?"true":"false"} @click=${this._handleFilter}>${u}</button>
                                `)}
                            </div>
                        `)}
                        ${R(s.length>0,()=>c`
                            <div><wa-button variant="brand" size="s" ?disabled=${!o} @click=${this._handlePlay}><span slot="start">${mr}</span>Play</wa-button></div>
                        `)}
                    </div>
                    ${R(a&&this._connection.value!=="restoring",()=>c`
                        <div class="ms-notice rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="status">
                            <span class="rl-text-m rl-width-fill">Some tracks here are in your Dropbox, which isn’t connected.</span>
                            <wa-button size="s" @click=${this._handleConnect}>Connect</wa-button>
                        </div>
                    `)}
                    <ms-item-list
                        .items=${s}
                        .context=${So(t,i)}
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
        `}};za([h({attribute:!1})],ms.prototype,"playlistId",2);za([D()],ms.prototype,"_filter",2);ms=za([E("ms-playlists-page")],ms);const i4="https://all.api.radio-browser.info/json/servers",s4=100,n4=100,o4=1e4;class gs extends Error{constructor(){super("No server of the station directory answered."),this.name="DirectoryUnavailableError"}}class a4{constructor(e){this._deps=e}async stations(e){const r=new URLSearchParams({hidebroken:"true",is_https:"true",order:"votes",reverse:"true",limit:String(s4)});e.name&&r.set("name",e.name),e.country&&r.set("countrycode",e.country),e.genre&&(r.set("tag",e.genre),r.set("tagExact","true")),e.language&&(r.set("language",e.language),r.set("languageExact","true"));const i=await this._get("/json/stations/search",r);return d4(i)}async countries(){const e=await this._get("/json/countries",new URLSearchParams({hidebroken:"true",order:"name"}));return Dn(e,"iso_3166_1").filter(r=>/^[A-Z]{2}$/.test(r.key))}async genres(){return Dn(await this._get("/json/tags",Dc()),"name")}async languages(){return Dn(await this._get("/json/languages",Dc()),"name")}async _get(e,r){const i=await this._serverList(),s=this._preferred&&i.includes(this._preferred)?[this._preferred,...i.filter(n=>n!==this._preferred)]:i;for(const n of s){const o=await this._fetchJson(`https://${n}${e}?${r}`);if(o!==void 0)return this._preferred=n,o}throw new gs}_serverList(){return this._servers??=this._fetchJson(i4).then(e=>{const r=Array.isArray(e)?[...new Set(e.map(i=>i?.name).filter(l4))]:[];if(r.length===0)throw new gs;return c4(r,this._deps.random??Math.random)}),this._servers.catch(()=>{this._servers=void 0}),this._servers}async _fetchJson(e){try{const r=await this._deps.fetch(e,{signal:AbortSignal.timeout(o4)});return r.ok?await r.json():void 0}catch{return}}}function Dc(){return new URLSearchParams({hidebroken:"true",order:"stationcount",reverse:"true",limit:String(n4)})}function l4(t){return typeof t=="string"&&/^[a-z0-9-]+\.api\.radio-browser\.info$/.test(t)}function c4(t,e){const r=[...t];for(let i=r.length-1;i>0;i--){const s=Math.floor(e()*(i+1));[r[i],r[s]]=[r[s],r[i]]}return r}function Dn(t,e){return Array.isArray(t)?t.flatMap(r=>{const i=r??{},s=typeof i[e]=="string"?i[e].trim():"",n=typeof i.stationcount=="number"?i.stationcount:0;return s&&n>0?[{key:s,count:n}]:[]}):[]}function d4(t){if(!Array.isArray(t))return[];const e=new Set;return t.flatMap(r=>{const i=u4(r);return!i||e.has(i.id)?[]:(e.add(i.id),[i])})}const ke=t=>typeof t=="string"?t.trim():"";function Bc(t){return[...new Set(ke(t).toLowerCase().split(",").map(e=>e.trim()).filter(Boolean))]}function u4(t){const e=t??{},r=ke(e.stationuuid),i=Xr(ke(e.url_resolved));if(!r||e.lastcheckok!==1||i?.protocol!=="https:")return;const s=ke(e.countrycode).toUpperCase(),n=ke(e.codec),o=typeof e.bitrate=="number"&&e.bitrate>0?e.bitrate:void 0,a=Xr(ke(e.homepage)),[l]=Bc(e.language);return{id:r,name:ke(e.name)||i.hostname,streams:[i.href],isHls:e.hls===1||co(i),source:"directory",directoryId:r,.../^[A-Z]{2}$/.test(s)?{country:s}:{},tags:Bc(e.tags),...l?{language:l}:{},...n&&n.toUpperCase()!=="UNKNOWN"?{codec:n}:{},...o?{bitrate:o}:{},...a?{homepage:a.href}:{}}}let Nc;function Vc(){return Nc??=new a4({fetch:(t,e)=>fetch(t,e)}),Nc}var h4=Object.defineProperty,p4=Object.getOwnPropertyDescriptor,Xe=(t,e,r,i)=>{for(var s=i>1?void 0:i?p4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&h4(e,r,s),s};const f4=400,Bn=new Map;function jc(t,e){let r=Bn.get(t);return r||(r=e(),Bn.set(t,r),r.catch(()=>Bn.delete(t))),r}const Vi={countries:"Countries",genres:"Genres",languages:"Languages"};function Ro(t){return t.charAt(0).toUpperCase()+t.slice(1)}function m4(t){return[t.genre&&Ro(t.genre),t.country&&ci(t.country),t.language&&Ro(t.language)].filter(Boolean).join(" · ")}function g4(t){if(t.view==="find")return{label:"Radio",view:{view:"home"}};if(t.view==="stations"){const e=Object.keys(t.filter),r=e.length!==1?void 0:e[0]==="country"?"countries":e[0]==="genre"?"genres":"languages";if(r)return{label:Vi[r],view:{view:"list",list:r}}}return{label:"Find stations online",view:{view:"find"}}}function v4(){return zd().get("q")?.trim()??""}let pe=class extends z{constructor(){super(...arguments),this.radio={view:"find"},this.compact=!1,this._typed="",this._query="",this._stations={state:"idle"},this._list={state:"idle"},this._kept=new C(this,di),this._repick={handleEvent:t=>this._handleRepick(t),capture:!0},this._request=0}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._searchTimer)}willUpdate(t){t.has("radio")&&this._open()}_open(){clearTimeout(this._searchTimer);const{radio:t}=this;switch(t.view){case"find":this._query=v4(),this._typed=this._query,this._search(this._query);break;case"list":this._loadList(t.list);break;case"stations":this._loadStations(t.filter);break}}_search(t){t?this._loadStations({name:t}):(this._request+=1,this._stations={state:"idle"})}async _loadStations(t){const e=++this._request;this._stations={state:"loading"};try{const r=await jc(`stations:${JSON.stringify(t)}`,()=>Vc().stations(t));if(e!==this._request)return;w.dispatch(Xl(r)),this._stations={state:"done",value:r}}catch(r){if(!(r instanceof gs))throw r;e===this._request&&(this._stations={state:"unavailable"})}}async _loadList(t){const e=++this._request;this._list={state:"loading"};try{const r=Vc(),i=await jc(`list:${t}`,()=>t==="countries"?r.countries():t==="genres"?r.genres():r.languages());e===this._request&&(this._list={state:"done",value:i})}catch(r){if(!(r instanceof gs))throw r;e===this._request&&(this._list={state:"unavailable"})}}_handleInput(t){this._typed=t.target.value??"";const e=this._typed.trim();e!==this._query&&(this._query=e,clearTimeout(this._searchTimer),this._searchTimer=setTimeout(()=>this._sendSearch(),f4))}_handleKeydown(t){t.key==="Enter"&&(clearTimeout(this._searchTimer),this._sendSearch())}_sendSearch(){const t=this._query,e=re({view:"find"})+(t?`?${new URLSearchParams({q:t})}`:"");history.replaceState(history.state,"",Ae(e)),this._search(t)}_handleWay(t){const e=t.currentTarget.dataset.list;V(re({view:"list",list:e}),{dive:!0})}_handleEntry(t){const e=t.currentTarget.dataset.key??"";if(this.radio.view!=="list"||!e)return;const r=this.radio.list==="countries"?{country:e}:this.radio.list==="genres"?{genre:e}:{language:e};V(re({view:"stations",filter:r}),{dive:!0})}_handleRepick(t){const e=t.target.closest(".ms-row")?.dataset.ref;if(!e||this._stations.state!=="done")return;const r=this._stations.value.find(i=>Ys(i.id)===e);r&&w.getState().radio.found[r.id]===void 0&&w.dispatch(Xl([r]))}_handleRetry(){this._open()}render(){const{radio:t}=this,e=g4(t),r=t.view==="find"?"Find stations online":t.view==="list"?Vi[t.list]:m4(t.filter);return c`
            <div class="ms-radio rl-column">
                ${Kt({back:{label:e.label,path:re(e.view)},title:r})}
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
                    <span slot="start" class="ms-top-search-icon">${ei}</span>
                </wa-input>
                <div class="ms-directory-ways rl-row rl-gap-s" role="list" aria-label="Browse the directory">
                    ${Object.keys(Vi).map(t=>c`
                        <button class="ms-show-all rl-row rl-nowrap rl-gap-xs" role="listitem" data-list=${t} @click=${this._handleWay}>
                            ${Vi[t]} ${de}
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
        `}_renderList(){return this._renderAnswer(this._list,t=>{if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-m">The directory lists none.</p>`;const e=this.radio.view==="list"&&this.radio.list==="countries",r=t.map(i=>({...i,name:e?ci(i.key):Ro(i.key)}));return e&&r.sort((i,s)=>i.name.localeCompare(s.name)),c`
                <div class="ms-nav-list" role="list">
                    ${Jt(r,i=>i.key,i=>c`
                        <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-key=${i.key} @click=${this._handleEntry}>
                            <span class="ms-row-main rl-text-truncate rl-width-fill">${i.name}</span>
                            <span class="ms-row-icon ms-text-muted">${de}</span>
                        </button>
                    `)}
                </div>
            `})}_renderStations(){return this._renderAnswer(this._stations,t=>this._renderResults(t,"The directory has no stations here that play in a browser."))}_renderResults(t,e){if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-m">${e}</p>`;const r=new Map(this._kept.value.map(s=>[s.id,s])),i=t.map(s=>r.get(s.id)??ha(s,!1));return c`<ms-station-list .stations=${i} ?compact=${this.compact} results @click=${this._repick}></ms-station-list>`}_renderAnswer(t,e){switch(t.state){case"idle":return $;case"loading":return c`
                    <div class="rl-column rl-align-center rl-padding-y-xl" role="status" aria-label="Asking the directory">
                        <wa-spinner class="ms-page-spinner"></wa-spinner>
                    </div>
                `;case"unavailable":return c`
                    <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="alert">
                        <p>The station directory isn’t answering. Check your connection, or try again later. Your stations still play.</p>
                        <div><wa-button size="s" @click=${this._handleRetry}>Try again</wa-button></div>
                    </div>
                `;case"done":return e(t.value)}}};Xe([h({attribute:!1})],pe.prototype,"radio",2);Xe([h({type:Boolean})],pe.prototype,"compact",2);Xe([D()],pe.prototype,"_typed",2);Xe([D()],pe.prototype,"_query",2);Xe([D()],pe.prototype,"_stations",2);Xe([D()],pe.prototype,"_list",2);pe=Xe([E("ms-station-directory")],pe);var w4=Object.defineProperty,y4=Object.getOwnPropertyDescriptor,Ia=(t,e,r,i)=>{for(var s=i>1?void 0:i?y4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&w4(e,r,s),s};let vs=class extends z{constructor(){super(...arguments),this.radio={view:"home"},this.compact=!1,this._stations=new C(this,di)}render(){if(this.radio.view!=="home")return c`<ms-station-directory .radio=${this.radio} ?compact=${this.compact}></ms-station-directory>`;const t=this._stations.value;return c`
            <div class="ms-radio rl-column">
                ${Kt({title:"Radio",add:{label:"+ Add station",sheet:"add-station"}})}
                <div class="ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.length>0?c`
                            <section class="rl-column rl-gap-xs" aria-labelledby="ms-radio-yours">
                                <h2 id="ms-radio-yours" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                                    Your stations · ${t.length.toLocaleString()}
                                </h2>
                                <ms-station-list .stations=${t} ?compact=${this.compact}></ms-station-list>
                            </section>
                        `:Ve("No radio stations")}
                </div>
            </div>
        `}};Ia([h({attribute:!1})],vs.prototype,"radio",2);Ia([h({type:Boolean})],vs.prototype,"compact",2);vs=Ia([E("ms-radio-source")],vs);function b4(t,e){const r=le(e).split(/\s+/).filter(Boolean);return r.length===0?[]:t.filter(i=>{const s=oa([i.name,i.subtitle,...i.tags,i.country&&ci(i.country)]);return r.every(n=>s.includes(n))})}function _4(t,e){const r=le(e).split(/\s+/).filter(Boolean);return r.length===0?[]:t.filter(i=>{const s=le([i.title,i.artist,i.channel].filter(Boolean).join(`
`));return r.every(n=>s.includes(n))})}const Po=200;function Uc(t){return t.slice(0,Po)}function x4(t){const e=le(t.query).split(/\s+/).filter(Boolean),r=i=>e.length>0&&e.every(s=>le(i).includes(s));return{dropbox:C4(t.dropbox,t.query,e.length>0),radio:{matches:b4(t.stations,t.query)},youtube:{matches:_4(t.videos,t.query)},playlists:{matches:t.playlists.filter(i=>r(i.name))}}}function C4({connection:t,scan:e,tracks:r},i,s){if(t!=="connected"&&t!=="restoring")return;let n="loading";return t==="connected"&&e==="done"?n="done":t==="connected"&&e==="error"&&(n="failed"),{matches:s?v1(r,i):[],state:n}}function $4(t){return t.map(e=>lt(e.id))}var k4=Object.defineProperty,S4=Object.getOwnPropertyDescriptor,rp=(t,e,r,i)=>{for(var s=i>1?void 0:i?S4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&k4(e,r,s),s};const L4={loading:"Loading your library…",failed:"Couldn’t list your Dropbox library.",done:void 0};let Mo=class extends z{constructor(){super(...arguments),this.compact=!1,this._query=new C(this,kv),this._connection=new C(this,Gt),this._tracks=new C(this,pr),this._scan=new C(this,Js),this._stations=new C(this,di),this._videos=new C(this,Cr),this._playlists=new C(this,Lr)}updated(){this._connection.value==="connected"&&w.dispatch(Jr())}_search(){return x4({query:this._query.value,dropbox:{connection:this._connection.value,scan:this._scan.value.status,tracks:this._tracks.value},stations:this._stations.value,videos:this._videos.value,playlists:this._playlists.value})}_handleBackdropClick(t){t.target===t.currentTarget&&us()}_handleKeydown(t){t.key==="Escape"&&us()}_handleOpenPlaylist(t){const e=t.currentTarget.dataset.playlist;e&&V(Ee(e))}render(){const t=this._query.value.trim();return c`
            <div class="ms-search-overlay" @click=${this._handleBackdropClick} @keydown=${this._handleKeydown}>
                <div class="ms-search-panel rl-column rl-gap-xl rl-padding-y-m rl-scroll" role="region" aria-label="Search results">
                    ${t?this._renderResults():c`
                        <p class="ms-text-muted rl-padding-x-m">Search your music, stations, videos and playlists.</p>
                    `}
                </div>
            </div>
        `}_renderResults(){const{dropbox:t,radio:e,youtube:r,playlists:i}=this._search(),s=[...t?[{id:"dropbox",title:"Dropbox",refs:$4(t.matches),followsFolder:!0,note:L4[t.state]}]:[],{id:"radio",title:"Radio",refs:e.matches.map(o=>o.ref)},{id:"youtube",title:"YouTube",refs:r.matches.map(o=>o.ref)}];return s.every(o=>o.refs.length===0&&!o.note)&&i.matches.length===0?c`<p class="ms-text-muted rl-padding-x-m" role="status">Nothing matches “${this._query.value.trim()}”.</p>`:c`
            ${s.map(o=>this._renderItemGroup(o))}
            ${R(i.matches.length>0,()=>this._renderPlaylists(i.matches))}
        `}_renderGroup(t,e,r,i){const s=r>Po;return c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-results-${t}">
                <h2 id="ms-results-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                    ${r>0?`${e} · ${r.toLocaleString()}`:e}
                </h2>
                ${i}
                ${R(s,()=>c`
                    <p class="rl-text-m ms-text-muted rl-padding-x-m" role="status">
                        Showing ${Po.toLocaleString()} of ${r.toLocaleString()}. Type more to narrow it.
                    </p>
                `)}
            </section>
        `}_renderItemGroup(t){const{id:e,title:r,refs:i,note:s}=t;if(i.length===0&&!s)return $;const n=t.followsFolder?null:{kind:"list",refs:i},o=c`
            ${R(s,a=>c`<p class="rl-text-m ms-text-muted rl-padding-x-m" role="status">${a}</p>`)}
            ${R(i.length>0,()=>c`
                <ms-item-list
                    search
                    .items=${Uc(i).map(a=>({ref:a}))}
                    .context=${n}
                    ?compact=${this.compact}
                ></ms-item-list>
            `)}
        `;return this._renderGroup(e,r,i.length,o)}_renderPlaylists(t){const e=c`
            <div class="ms-nav-list" role="list">
                ${Jt(Uc(t),r=>r.id,r=>c`
                    <button class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-playlist=${r.id} @click=${this._handleOpenPlaylist}>
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <span class="ms-row-lead ms-row-icon">${Ht(r)?pi:Er}</span>
                            <span class="rl-column rl-width-fill">
                                <span class="ms-row-main rl-text-truncate">${r.name}</span>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${_a(r)}</span>
                            </span>
                        </span>
                        <span class="ms-row-icon">${de}</span>
                    </button>
                `)}
            </div>
        `;return this._renderGroup("playlists","Playlists",t.length,e)}};rp([h({type:Boolean})],Mo.prototype,"compact",2);Mo=rp([E("ms-search-overlay")],Mo);var A4=Object.defineProperty,E4=Object.getOwnPropertyDescriptor,Fa=(t,e,r,i)=>{for(var s=i>1?void 0:i?E4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&A4(e,r,s),s};const T4=150;function R4(t){const e=t.composedPath()[0];return e instanceof HTMLElement&&(e.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(e.tagName))}let ws=class extends z{constructor(){super(...arguments),this.compact=!1,this._open=new C(this,xh),this._newBuild=new C(this,wu),this._title=new C(this,Ev),this._wasOpen=!1,this._handleShortcut=t=>{t.key!=="/"||t.metaKey||t.ctrlKey||t.altKey||R4(t)||(t.preventDefault(),this._handleOpen())}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this._handleShortcut)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._handleShortcut),clearTimeout(this._debounce)}updated(t){super.updated(t);const e=this._open.value;this._wasOpen&&!e&&this._field&&(clearTimeout(this._debounce),this._field.blur(),this._field.value=""),this._wasOpen=e}_handleOpen(){const t=this._field;t&&(t.hidden=!1,t.focus())}_handleFocus(){yc()}_handleInput(t){const e=t.target.value??"";yc(),clearTimeout(this._debounce),this._debounce=setTimeout(()=>w.dispatch(Cv(e)),T4)}_handleKeydown(t){t.key==="Escape"&&(t.preventDefault(),us())}_handleClose(){us()}_handleBack(){const t=this._title.value?.back;t&&Xo(t.path)}_handleAdd(){const t=this._title.value?.add;t&&w.dispatch(wt({kind:t.sheet}))}_handleSettings(){V(Jm(),{dive:!0})}render(){const t=this._open.value,e=this._title.value,r=this._newBuild.value;return c`
            <header class="ms-top-bar rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-s">
                ${R(!t&&e?.back,i=>c`
                    <button class="ms-icon-btn ms-back-btn" aria-label="Back to ${i.label}" @click=${this._handleBack}>${ww}</button>
                `)}
                ${R(!t,()=>c`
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
                    <span slot="start" class="ms-top-search-icon">${ei}</span>
                </wa-input>
                ${t?c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Close search" @click=${this._handleClose}>${Me}</button>
                    `:c`
                        ${R(e?.add,i=>c`
                            <wa-button class="ms-top-add" appearance="outlined" size="s" pill @click=${this._handleAdd}>${i.label}</wa-button>
                        `)}
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Search everything" aria-keyshortcuts="/" @click=${this._handleOpen}>${ei}</button>
                        <button
                            class="ms-icon-btn ms-top-bar-btn ms-settings-btn"
                            aria-label=${r?"Settings, a new version is available":"Settings"}
                            @click=${this._handleSettings}
                        >
                            ${vw}
                            ${R(r,()=>c`<span class="ms-settings-badge" aria-hidden="true"></span>`)}
                        </button>
                    `}
            </header>
        `}};Fa([h({type:Boolean})],ws.prototype,"compact",2);Fa([N(".ms-top-search")],ws.prototype,"_field",2);ws=Fa([E("ms-top-bar")],ws);const P4=320,M4=240;function Hc(t,e){return{width:Math.max(0,t.width-e.left-e.right),height:Math.max(0,t.height-e.top-e.bottom)}}function O4(t,e,r){const i=[{top:0,right:0,bottom:t.height-e.top+r,left:0},{top:e.bottom+r,right:0,bottom:0,left:0},{top:0,right:t.width-e.left+r,bottom:0,left:0},{top:0,right:0,bottom:0,left:e.right+r}],s=o=>{const{width:a,height:l}=Hc(t,o);return a*l},n=i.filter(o=>{const{width:a,height:l}=Hc(t,o);return a>=P4&&l>=M4});return(n.length>0?n:i).reduce((o,a)=>s(a)>s(o)?a:o)}function z4(t,e,r){const{top:i,left:s,bottom:n,right:o}=e,a=Math.max(0,Math.min(r,(o-s)/2,(n-i)/2)),l=`A${a} ${a} 0 0 1`,d=`M${s+a} ${i}H${o-a}${l} ${o} ${i+a}V${n-a}${l} ${o-a} ${n}H${s+a}${l} ${s} ${n-a}V${i+a}${l} ${s+a} ${i}Z`;return`path(evenodd, "M0 0H${t.width}V${t.height}H0Z${d}")`}class I4{constructor(e,r,i=window){this._key="",this._check=()=>{this._measure()&&this._host.requestUpdate(),this._frame=this._window.requestAnimationFrame(this._check)},this._host=e,this._findArea=r,this._window=i,e.addController(this)}start(){this._frame===void 0&&(this._measure(),this._frame=this._window.requestAnimationFrame(this._check))}stop(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this.placement=void 0,this._key=""}hostDisconnected(){this.stop()}_measure(){const e=this._findArea(),r=e?this._placementFor(e):void 0,i=r?JSON.stringify(r):"";return i===this._key?!1:(this._key=i,this.placement=r,!0)}_placementFor(e){const{top:r,left:i,bottom:s,right:n}=e.getBoundingClientRect(),o={top:r,left:i,bottom:s,right:n},a={width:this._window.innerWidth,height:this._window.innerHeight};return{inset:O4(a,o,this._gapFor(a)),dimming:z4(a,o,this._radiusOf(e))}}_gapFor(e){const r=`${e.width}x${e.height}`;if(this._gap?.view!==r){const i=Number.parseFloat(this._window.getComputedStyle(this._host).getPropertyValue("--ms-box-gap"));this._gap={view:r,value:Number.isNaN(i)?0:i}}return this._gap.value}_radiusOf(e){if(this._radius?.element!==e){const r=Number.parseFloat(this._window.getComputedStyle(e).borderTopLeftRadius);this._radius={element:e,value:Number.isNaN(r)?0:r}}return this._radius.value}}var F4=Object.defineProperty,D4=Object.getOwnPropertyDescriptor,mi=(t,e,r,i)=>{for(var s=i>1?void 0:i?D4(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&F4(e,r,s),s};let vr=class extends z{constructor(){super(...arguments),this._checking=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._checking=!1,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._checking)return;const r=++this._checkCount;this._checking=!0,this._failure=void 0;const i=await Wu(e,Gu());r===this._checkCount&&(this._checking=!1,i.ok?this._add(i):this._failure={reason:i.reason,stream:i.stream})}_handleAddAnyway(){const t=this._failure?.stream;t&&this._add(t)}_handleDismiss(){this._failure=void 0}_add(t){const e=this._nameInput?.value?.trim()??"",r=Xr(t.streamUrl),i=e||(r?sg(r):t.streamUrl);w.dispatch(ma({name:i,streamUrl:t.streamUrl,isHls:t.isHls})),this._failure=void 0,this._urlInput&&(this._urlInput.value=""),this._nameInput&&(this._nameInput.value="")}render(){return c`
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
                <p>${Ww[t.reason]}</p>
                <div class="rl-row rl-gap-m">
                    ${t.stream?c`<wa-button size="s" @click=${this._handleAddAnyway}>Add anyway</wa-button>`:$}
                    <wa-button size="s" appearance="plain" @click=${this._handleDismiss}>Dismiss</wa-button>
                </div>
            </div>
        `}};mi([D()],vr.prototype,"_checking",2);mi([D()],vr.prototype,"_failure",2);mi([N(".ms-add-station-url")],vr.prototype,"_urlInput",2);mi([N(".ms-add-station-name")],vr.prototype,"_nameInput",2);vr=mi([E("ms-add-station")],vr);const B4="https://www.youtube.com/oembed",N4=8e3;async function V4(t,e=(r,i)=>fetch(r,i)){const r=`${B4}?format=json&url=${encodeURIComponent($u(t))}`;let i;try{i=await e(r,{signal:AbortSignal.timeout(N4)})}catch(a){if(a instanceof TypeError||a instanceof DOMException)return{ok:!1,reason:"unreachable"};throw a}if(i.status===401)return{ok:!1,reason:"not-embeddable"};if(i.status===404||i.status===403)return{ok:!1,reason:"not-found"};if(!i.ok)return{ok:!1,reason:"unreachable"};let s;try{s=await i.json()}catch(a){if(a instanceof SyntaxError)return{ok:!1,reason:"unreachable"};throw a}const{title:n,author_name:o}=s??{};return typeof n!="string"||n.trim()===""?{ok:!1,reason:"unreachable"}:{ok:!0,info:{title:n.trim(),channel:typeof o=="string"?o.trim():""}}}const j4=new Set(["official","music","video","videoclip","clip","lyric","lyrics","audio","visualizer","visualiser","hd","hq","uhd","4k","8k","1080p","720p","remaster","remastered","mv","m/v","with","explicit","full","version"]),U4=/\([^()]*\)|\[[^\[\]]*\]|【[^【】]*】/g,ip=[" - "," – "," — "],sp=" | ";function qc(t){const e=t.toLowerCase().split(/[\s,/&+]+/).filter(Boolean);return e.length>0&&e.every(r=>j4.has(r)||/^(?:19|20)\d{2}$/.test(r))}function H4(t){let e=t.replace(U4,r=>qc(r.slice(1,-1))?"":r);for(const r of[sp,...ip]){const i=e.lastIndexOf(r);i>0&&qc(e.slice(i+r.length))&&(e=e.slice(0,i))}return e.replace(/\s+/g," ").trim()}function Kc(t){const e=t.replace(/\s+-\s+Topic$/i,"").replace(/(?<=\S)VEVO$/i,"").trim();return e===""?void 0:e}function Yc(t,e){for(const r of e){const i=t.indexOf(r);if(i<=0)continue;const s=t.slice(0,i).trim(),n=t.slice(i+r.length).trim();if(s&&n)return{left:s,right:n}}}function q4(t,e){const r=H4(t);if(r==="")return{title:t.trim(),artist:Kc(e)};const i=Yc(r,ip)??Yc(r,[sp]);return i?{title:i.right,artist:i.left}:{title:r,artist:Kc(e)}}const K4=/^[A-Za-z0-9_-]{11}$/,Y4=new Set(["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"]),W4="youtu.be",X4=new Set(["shorts","embed","live","v"]);function G4(t){const e=J4(t.trim());if(!e)return{kind:"unknown"};const r=e.pathname.split("/").filter(Boolean);if(e.hostname===W4)return Nn(r[0]);if(!Y4.has(e.hostname))return{kind:"unknown"};const[i,s]=r;return i==="watch"?e.searchParams.has("v")?Nn(e.searchParams.get("v")??void 0):{kind:"unknown"}:i!==void 0&&X4.has(i)?Nn(s):i==="playlist"||i==="channel"||i==="c"||i==="user"||i?.startsWith("@")?{kind:"collection"}:{kind:"unknown"}}function Nn(t){return t!==void 0&&K4.test(t)?{kind:"video",id:t}:{kind:"unknown"}}function J4(t){if(t)for(const e of[t,`https://${t}`])try{const r=new URL(e);if(r.protocol==="http:"||r.protocol==="https:")return r}catch(r){if(!(r instanceof TypeError))throw r}}async function Z4(t,e,r){const i=G4(t);if(i.kind==="unknown")return{ok:!1,reason:"invalid-link"};if(i.kind==="collection")return{ok:!1,reason:"collection"};if(e.has(i.id))return{ok:!1,reason:"already-added",existingId:i.id};const s=await V4(i.id,r);if(!s.ok)return{ok:!1,reason:s.reason};const{title:n,channel:o}=s.info;return{ok:!0,id:i.id,channel:o,videoTitle:n,guess:q4(n,o)}}const Q4={"invalid-link":"That isn’t a YouTube video link. Paste the address of a video, like youtube.com/watch?v=… or youtu.be/….",collection:"That link is a playlist or a channel. Open one video and paste its link.","already-added":"This video is already in your list.","not-found":"YouTube has no video at that link. It may have been removed or made private.","not-embeddable":"The owner of this video doesn’t allow it to play outside YouTube, so it can’t be added.",unreachable:"Couldn’t reach YouTube to check the link. Check your connection and try again."};var tb=Object.defineProperty,eb=Object.getOwnPropertyDescriptor,Ge=(t,e,r,i)=>{for(var s=i>1?void 0:i?eb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&tb(e,r,s),s};let fe=class extends z{constructor(){super(...arguments),this._checking=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._checking=!1,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._checking)return;const r=++this._checkCount;this._checking=!0,this._failure=void 0;const i=new Set(w.getState().videos.videos.map(n=>n.id)),s=await Z4(e,i);if(r===this._checkCount){if(this._checking=!1,!s.ok){this._failure=s.reason;return}this._found={id:s.id,videoTitle:s.videoTitle,channel:s.channel,title:s.guess.title,artist:s.guess.artist??""}}}_handleSave(t){t.preventDefault();const e=this._found;if(!e)return;const r=(this._titleInput?.value??e.title).trim()||e.videoTitle,i=(this._artistInput?.value??e.artist).trim();w.dispatch(wa({id:e.id,title:r,artist:i||void 0,channel:e.channel})),this._found=void 0,this._urlInput&&(this._urlInput.value="")}_handleBack(){this._found=void 0}render(){return this._found?this._renderReview(this._found):this._renderLink()}_renderLink(){return c`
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
                ${this._failure?c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${Q4[this._failure]}</div>`:$}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._checking}>Find video</wa-button>
                    ${this._checking?c`<span class="rl-text-m ms-text-muted" role="status">Checking with YouTube…</span>`:$}
                </div>
            </form>
        `}_renderReview(t){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSave} novalidate>
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${t.videoTitle} .icon=${ku(t.id)}></ms-cover-tile>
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
        `}};Ge([D()],fe.prototype,"_checking",2);Ge([D()],fe.prototype,"_failure",2);Ge([D()],fe.prototype,"_found",2);Ge([N(".ms-add-video-url")],fe.prototype,"_urlInput",2);Ge([N(".ms-add-video-title")],fe.prototype,"_titleInput",2);Ge([N(".ms-add-video-artist")],fe.prototype,"_artistInput",2);fe=Ge([E("ms-add-video")],fe);var rb=Object.getOwnPropertyDescriptor,ib=(t,e,r,i)=>{for(var s=i>1?void 0:i?rb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=o(s)||s);return s};const sb=["Google Drive","OneDrive","S3 / WebDAV"];let Wc=class extends z{constructor(){super(...arguments),this._connection=new C(this,Gt),this._account=new C(this,s1),this._scan=new C(this,Js)}_handleRefresh(){w.dispatch(jt())}_handleDisconnect(){w.dispatch(at())}render(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold">Add a source</h2>
                <p class="rl-text-m ms-text-muted">Where is your music?</p>
            </div>
            <section class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m" aria-labelledby="ms-add-source-dropbox">
                <div class="rl-row rl-justify-between rl-gap-m">
                    <strong id="ms-add-source-dropbox">Dropbox</strong>
                    ${e?c`<span class="rl-row rl-gap-s rl-nowrap"><span class="ms-status-dot" aria-hidden="true"></span>Connected</span>`:$}
                </div>
                <p class="rl-text-m ms-text-muted">Plays the MP3s in your Apps › ${Pe} folder.</p>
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
                ${sb.map(r=>c`
                    <li class="rl-row rl-justify-between rl-gap-m"><span>${r}</span><span class="rl-text-m ms-text-muted">coming soon</span></li>
                `)}
            </ul>
        `}};Wc=ib([E("ms-add-source")],Wc);var nb=Object.defineProperty,ob=Object.getOwnPropertyDescriptor,Da=(t,e,r,i)=>{for(var s=i>1?void 0:i?ob(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&nb(e,r,s),s};const ab={"ms-menu-item":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0};let ys=class extends z{constructor(){super(...arguments),this.ref="",this._inputs=new C(this,nn),this._favorites=new C(this,ah),this._playlists=new C(this,Lr)}_close(){w.dispatch(se())}_handleFavorite(){w.dispatch(nh(this.ref)),this._close()}_handleAddToPlaylist(){w.dispatch(wt({kind:"add-to-playlist",ref:this.ref}))}_handleShowFolder(t){const e=t.currentTarget.dataset.folder??"";this._close(),V(ae(e?e.split("/"):[]))}_handleKeepStation(){w.dispatch(Ju(this.ref)),this._close()}_handleMoreLikeThis(){w.dispatch(wt({kind:"more-like-station",ref:this.ref}))}_handleRemoveFromPlaylist(){this.playlistId&&w.dispatch(Ca({playlistId:this.playlistId,ref:this.ref})),this._close()}_handleRemoveStation(){w.dispatch(wt({kind:"remove-station",ref:this.ref}))}_handleRemoveVideo(){w.dispatch(wt({kind:"remove-video",ref:this.ref}))}_handleOpenOnYouTube(t){const e=t.currentTarget.dataset.url;this._close(),e&&window.open(e,"_blank","noopener,noreferrer")}_snapshot(){for(const t of this._playlists.value){const e=t.entries.find(r=>r.ref===this.ref);if(e)return e.snapshot}}render(){this._inputs.value;const t=pt(w.getState(),this.ref),e=this._favorites.value.has(this.ref),r=qt(w.getState(),this.playlistId);let s=this._snapshot()?.title||"This item",n=t.available?"":Gh(t.reason);t.available&&t.kind==="track"?(s=t.track.title,n=ua(t.track)):t.available&&t.kind==="video"?(s=t.video.title,n=t.video.subtitle):t.available&&(s=t.station.name,n=`${t.station.subtitle} · Live radio`);const o=t.available&&t.kind==="video"?t.video:void 0,a=t.available&&t.kind==="station"?t.station:void 0,l=G(this.ref),d=a!==void 0&&Lo(a)!==void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold rl-text-truncate">${s}</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${n}</p>
            </div>
            <div class="ms-menu rl-column" role="menu">
                ${t.available||e?this._renderEntry(e?pi:Dh,e?"Remove from favorites":"Add to favorites",this._handleFavorite):$}
                ${t.available?this._renderEntry(Er,"Add to playlist…",this._handleAddToPlaylist):$}
                ${t.available&&t.kind==="track"?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-folder=${t.track.folder} @click=${this._handleShowFolder}>
                            <span class="ms-menu-icon">${rn}</span>
                            <span class="rl-text-truncate rl-width-fill">Show in folder · ${t.track.folder?t.track.folder.split("/").join(" › "):"Dropbox"}</span>
                        </button>
                    `:$}
                ${o?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-url=${o.watchUrl} @click=${this._handleOpenOnYouTube}>
                            <span class="ms-menu-icon">${mw}</span>
                            <span class="rl-text-truncate rl-width-fill">Open on YouTube</span>
                        </button>
                    `:$}
                ${a&&!a.kept?this._renderEntry(Fh,"Add to my stations",this._handleKeepStation):$}
                ${d?this._renderEntry(Aa,"More like this",this._handleMoreLikeThis):$}
                ${r&&!Ht(r)?this._renderEntry(Me,`Remove from ${r.name}`,this._handleRemoveFromPlaylist):$}
                ${a?.kept?this._renderEntry(Me,"Remove station…",this._handleRemoveStation,!0):$}
                ${l?.kind==="video"?this._renderEntry(Me,"Remove video…",this._handleRemoveVideo,!0):$}
            </div>
            ${R(o,()=>c`
                <p class="rl-text-m ms-text-muted rl-padding-x-s rl-padding-y-s">Plays while the app is open. YouTube pauses the video when the screen locks.</p>
            `)}
        `}_renderEntry(t,e,r,i=!1){return c`
            <button class=${P({...ab,"ms-menu-item--danger":i})} role="menuitem" @click=${r}>
                <span class="ms-menu-icon">${t}</span>
                <span class="rl-text-truncate rl-width-fill">${e}</span>
            </button>
        `}};Da([h()],ys.prototype,"ref",2);Da([h({attribute:"playlist-id"})],ys.prototype,"playlistId",2);ys=Da([E("ms-item-menu")],ys);var lb=Object.defineProperty,cb=Object.getOwnPropertyDescriptor,Mr=(t,e,r,i)=>{for(var s=i>1?void 0:i?cb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&lb(e,r,s),s};let qe=class extends z{constructor(){super(...arguments),this.mode="create",this._name=""}connectedCallback(){super.connectedCallback(),this.mode==="rename"&&(this._name=qt(w.getState(),this.playlistId)?.name??"")}async firstUpdated(){await this._input?.updateComplete,this._input?.focus()}_handleInput(t){this._name=t.target.value??""}async _handleSubmit(t){t.preventDefault();const e=this._name.trim();if(!e)return;if(this.mode==="rename"){this.playlistId&&w.dispatch(th({id:this.playlistId,name:e})),w.dispatch(se());return}const r=await w.dispatch(Zg({name:e,ref:this.ref})).unwrap();w.dispatch(se()),r&&this.ref===void 0&&V(Ee(r))}_handleCancel(){this.mode==="create"&&this.ref!==void 0?w.dispatch(wt({kind:"add-to-playlist",ref:this.ref})):w.dispatch(se())}render(){const t=this.mode==="rename";return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSubmit}>
                <div class="rl-column rl-gap-xs ms-sheet-head">
                    <h2 class="rl-text-l rl-font-bold">${t?"Rename playlist":"New playlist"}</h2>
                    ${!t&&this.ref!==void 0?c`<p class="rl-text-m ms-text-muted">What you were adding goes in it.</p>`:$}
                </div>
                <wa-input
                    label="Name"
                    autocomplete="off"
                    maxlength=${xa}
                    .value=${this._name}
                    @input=${this._handleInput}
                ></wa-input>
                <div class="rl-row rl-gap-m ms-sheet-actions">
                    <wa-button appearance="plain" @click=${this._handleCancel}>Cancel</wa-button>
                    <wa-button type="submit" variant="brand" ?disabled=${!this._name.trim()}>${t?"Save":"Create"}</wa-button>
                </div>
            </form>
        `}};Mr([h()],qe.prototype,"mode",2);Mr([h()],qe.prototype,"ref",2);Mr([h({attribute:"playlist-id"})],qe.prototype,"playlistId",2);Mr([D()],qe.prototype,"_name",2);Mr([N("wa-input")],qe.prototype,"_input",2);qe=Mr([E("ms-playlist-name-form")],qe);var db=Object.defineProperty,ub=Object.getOwnPropertyDescriptor,Ba=(t,e,r,i)=>{for(var s=i>1?void 0:i?ub(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&db(e,r,s),s};let bs=class extends z{constructor(){super(...arguments),this.ref="",this._pending=new Set,this._playlists=new C(this,Lr),this._inputs=new C(this,nn)}async _handleToggle(t){const e=t.target.dataset.playlist,r=this._playlists.value.find(s=>s.id===e);if(!e||!r)return;const i=!Ut(r,this.ref);i&&(this._pending=new Set([...this._pending,e]));try{await w.dispatch(sh({playlistId:e,ref:this.ref}))}finally{i&&(this._pending=new Set([...this._pending].filter(s=>s!==e)))}}_handleNew(){w.dispatch(wt({kind:"new-playlist",ref:this.ref}))}_handleDone(){w.dispatch(se())}render(){this._inputs.value;const t=pt(w.getState(),this.ref),e=t.available?dg(t):"",r=t.available&&t.kind==="station"?va(w.getState(),t.station.id):void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold">Add to playlist</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${r?`${e} · ${Ra(r)}`:e}</p>
            </div>
            <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" @click=${this._handleNew}>
                <span class="ms-menu-icon">${Fh}</span>
                <span class="rl-width-fill">New playlist…</span>
            </button>
            <div class="ms-check-list rl-column" role="group" aria-label="Playlists">
                ${Jt(this._playlists.value,i=>i.id,i=>c`
                    <label class="ms-check-row rl-row rl-nowrap rl-gap-m">
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <input
                                type="checkbox"
                                data-playlist=${i.id}
                                .checked=${md(Ut(i,this.ref)||this._pending.has(i.id))}
                                ?disabled=${!t.available&&!Ut(i,this.ref)||r==="checking"}
                                @change=${this._handleToggle}
                            >
                            <span class="ms-menu-icon">${Ht(i)?pi:Er}</span>
                            <span class="rl-text-truncate rl-width-fill">${i.name}</span>
                        </span>
                        <span class="rl-text-m ms-text-muted">${i.entries.length.toLocaleString()}</span>
                    </label>
                `)}
            </div>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button variant="brand" @click=${this._handleDone}>Done</wa-button>
            </div>
        `}};Ba([h()],bs.prototype,"ref",2);Ba([D()],bs.prototype,"_pending",2);bs=Ba([E("ms-playlist-picker")],bs);var hb=Object.defineProperty,pb=Object.getOwnPropertyDescriptor,np=(t,e,r,i)=>{for(var s=i>1?void 0:i?pb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&hb(e,r,s),s};const fb={"item-menu":"Actions","add-to-playlist":"Add to playlist","new-playlist":"New playlist","playlist-menu":"Playlist actions","rename-playlist":"Rename playlist","delete-playlist":"Delete playlist","add-source":"Add a source","add-station":"Add a station","add-video":"Add a video","more-like-station":"More like this","remove-station":"Remove station","remove-video":"Remove video"};function mb(){const t=ar().shownOver();return t?.closest(".ms-box")??t}let Oo=class extends z{constructor(){super(...arguments),this._sheet=new C(this,tc),this._playlists=new C(this,Lr),this._compact=new fr(this,hi),this._clear=new I4(this,mb)}willUpdate(){this._sheet.value?this._clear.start():this._clear.stop()}updated(){const t=this._dialog;t&&(this._sheet.value&&!t.open?t.showModal():!this._sheet.value&&t.open&&t.close())}_close(){w.dispatch(se())}_handleDialogClose(){tc(w.getState())&&this._close()}_handleDialogClick(t){t.target===this._dialog&&this._close()}_handleRename(){const t=this._sheet.value;t?.kind==="playlist-menu"&&w.dispatch(wt({kind:"rename-playlist",playlistId:t.playlistId}))}_handleAskDelete(){const t=this._sheet.value;t?.kind==="playlist-menu"&&w.dispatch(wt({kind:"delete-playlist",playlistId:t.playlistId}))}_handleDelete(){const t=this._sheet.value;t?.kind==="delete-playlist"&&(w.dispatch(eh(t.playlistId)),this._close(),Wo()===Ee(t.playlistId)&&V(Ee(),{replace:!0}))}_handleFindStations(){this._close(),V(re({view:"find"}),{dive:!0})}_handleRemoveStation(){const t=this._sheet.value;if(t?.kind!=="remove-station")return;const e=G(t.ref);e?.kind==="station"&&w.dispatch(ns(e.id)),this._close()}_handleRemoveVideo(){const t=this._sheet.value;if(t?.kind!=="remove-video")return;const e=G(t.ref);e?.kind==="video"&&w.dispatch(Ws(e.id)),this._close()}render(){const t=this._sheet.value,e=this._compact.matches,r=this._clear.placement;return c`
            <dialog
                class=${P({"ms-sheet":!0,"ms-sheet--bottom":e,"ms-sheet--clear":r!==void 0,"ms-sheet--lifted":e&&r!==void 0&&r.inset.bottom>0})}
                style=${et(r?{"--ms-sheet-top":`${r.inset.top}px`,"--ms-sheet-right":`${r.inset.right}px`,"--ms-sheet-bottom":`${r.inset.bottom}px`,"--ms-sheet-left":`${r.inset.left}px`,"--ms-sheet-dimming":r.dimming}:{})}
                aria-label=${t?fb[t.kind]:"Sheet"}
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
                    <span class="ms-menu-icon">${ei}</span>
                    <span class="rl-width-fill">Find stations online</span>
                    <span class="ms-menu-icon">${de}</span>
                </button>
            </div>
            <h3 class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">Or add one by its link</h3>
            <ms-add-station></ms-add-station>
        `}_renderPlaylistMenu(t){const e=qt(w.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold rl-text-truncate ms-sheet-head">${e?.name??"Playlist"}</h2>
            <div class="ms-menu rl-column" role="menu">
                <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" @click=${this._handleRename}>
                    <span class="ms-menu-icon">${Er}</span><span class="rl-width-fill">Rename…</span>
                </button>
                <button class="ms-menu-item ms-menu-item--danger rl-row rl-nowrap rl-gap-m" role="menuitem" @click=${this._handleAskDelete}>
                    <span class="ms-menu-icon">${Me}</span><span class="rl-width-fill">Delete…</span>
                </button>
            </div>
        `}_renderDeletePlaylist(t){const e=qt(w.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Delete “${e?.name??"this playlist"}”?</h2>
            <p class="ms-text-muted">The tracks and stations in it stay where they are; only the playlist goes. This can’t be undone.</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleDelete}>Delete playlist</wa-button>
            </div>
        `}_renderRemoveStation(t){const e=Gr(w.getState(),t),r=this._playlists.value.filter(i=>Ut(i,t)).length;return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.name??"this station"}”?</h2>
            <p class="ms-text-muted">
                ${r>0?`It is in ${r===1?"a playlist":`${r} playlists`}, which will keep it, shown as removed.`:e?.source==="directory"?"You can find it again online.":"You can add it again with its stream link."}
            </p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveStation}>Remove station</wa-button>
            </div>
        `}_renderRemoveVideo(t){const e=fa(w.getState(),t),r=this._playlists.value.filter(i=>Ut(i,t)).length;return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.title??"this video"}”?</h2>
            <p class="ms-text-muted">
                ${r>0?`It is in ${r===1?"a playlist":`${r} playlists`}, which will keep it, shown as removed.`:"You can add it again with its link."}
            </p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveVideo}>Remove video</wa-button>
            </div>
        `}};np([N("dialog")],Oo.prototype,"_dialog",2);Oo=np([E("ms-sheets")],Oo);const gb="0.1.0";var vb=Object.defineProperty,wb=Object.getOwnPropertyDescriptor,op=(t,e,r,i)=>{for(var s=i>1?void 0:i?wb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&vb(e,r,s),s};const yb={"rl-column":!0,"rl-gap-m":!0,"rl-padding-l":!0,"rl-radius-m":!0},bb=[{value:"system",label:"System"},{value:"dark",label:"Dark"},{value:"light",label:"Light"}];let zo=class extends z{constructor(){super(...arguments),this._newBuild=new C(this,wu),this._theme=Rd()}_handleClose(){Xo(ur)}connectedCallback(){super.connectedCallback(),w.dispatch(or())}_handleReload(){location.reload()}_handleThemeChange(t){const{value:e}=t.target;this._theme=Td(typeof e=="string"?e:void 0),Dm(this._theme)}render(){return c`
            <div class="ms-settings rl-column">
                ${Kt({title:"Settings",keepTitle:!0,actions:c`<button class="ms-icon-btn ms-settings-close" aria-label="Close settings" @click=${this._handleClose}>${Me}</button>`})}
                <div class="rl-column rl-gap-xl rl-padding-x-m rl-padding-y-xl rl-height-fill rl-scroll">
                    ${this._renderSection("about","About",this._renderAbout(),this._newBuild.value)}
                    ${this._renderSection("account","Account",this._renderAccount())}
                    ${this._renderSection("appearance","Appearance",this._renderAppearance())}
                </div>
            </div>
        `}_renderSection(t,e,r,i=!1){return c`
            <section class="rl-column rl-gap-m" aria-labelledby="ms-settings-${t}">
                <h2 id="ms-settings-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e}</h2>
                <div class=${P({...yb,"ms-card":!i,"ms-notice":i})}>${r}</div>
            </section>
        `}_renderAbout(){return c`
            <div class="rl-row rl-justify-between rl-gap-m">
                <div class="rl-column rl-gap-xs">
                    <strong>${ui}</strong>
                    <span class="rl-text-m ms-text-muted">${gb} · ${vu.commit}</span>
                </div>
                ${R(this._newBuild.value,()=>c`
                    <div class="rl-column rl-align-end rl-gap-xs" role="status">
                        <span>New version available</span>
                        <wa-button size="s" variant="brand" @click=${this._handleReload}>Update</wa-button>
                    </div>
                `)}
            </div>
        `}_renderAccount(){return c`
            <div class="rl-row rl-gap-s">
                <strong>Sign in</strong>
                <span class="ms-text-muted">· coming soon</span>
            </div>
            <p class="rl-text-m ms-text-muted">
                Sync favorites and playlists across your devices. Everything here works without an account.
            </p>
        `}_renderAppearance(){return c`
            <wa-radio-group label="Theme" name="theme" orientation="horizontal" .value=${this._theme} @change=${this._handleThemeChange}>
                ${bb.map(t=>c`
                    <wa-radio appearance="button" value=${t.value}>${t.label}</wa-radio>
                `)}
            </wa-radio-group>
            <p class="rl-text-m ms-text-muted">System follows your device’s light or dark setting.</p>
        `}};op([D()],zo.prototype,"_theme",2);zo=op([E("ms-settings-page")],zo);var _b=Object.defineProperty,xb=Object.getOwnPropertyDescriptor,Na=(t,e,r,i)=>{for(var s=i>1?void 0:i?xb(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&_b(e,r,s),s};const Xc=new WeakSet;let _s=class extends z{constructor(){super(...arguments),this.route={page:"youtube"},this.compact=!1,this._videos=new C(this,Cr)}updated(t){const{route:e}=this;!t.has("route")||e.reveal===void 0||Xc.has(e)||(Xc.add(e),this._reveal(e.reveal))}async _reveal(t){await this.querySelector("ms-item-list")?.updateComplete;const e=this.querySelector(".ms-youtube-body"),r=this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`);if(!e||!r)return;const i=e.getBoundingClientRect(),{top:s,bottom:n}=r.getBoundingClientRect();s>=i.top&&n<=i.bottom||(e.scrollTop+=s-i.top-(i.height-(n-s))/2)}render(){const t=this._videos.value;return c`
            <div class="ms-youtube rl-column">
                ${Kt({title:"YouTube",add:{label:"+ Add video",sheet:"add-video"}})}
                <div class="ms-youtube-body ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.length>0?c`
                            <section class="rl-column rl-gap-xs" aria-labelledby="ms-youtube-added">
                                <h2 id="ms-youtube-added" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                                    Your videos · ${t.length.toLocaleString()}
                                </h2>
                                <ms-item-list .items=${t.map(e=>({ref:e.ref}))} ?compact=${this.compact}></ms-item-list>
                            </section>
                        `:Ve("No YouTube videos")}
                </div>
            </div>
        `}};Na([h({attribute:!1})],_s.prototype,"route",2);Na([h({type:Boolean})],_s.prototype,"compact",2);_s=Na([E("ms-youtube-source")],_s);var Cb=Object.defineProperty,$b=Object.getOwnPropertyDescriptor,Va=(t,e,r,i)=>{for(var s=i>1?void 0:i?$b(e,r):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(s=(i?o(e,r,s):o(s))||s);return i&&s&&Cb(e,r,s),s};function kb(){const[t]=performance.getEntriesByType("navigation");return t===void 0||t.type==="navigate"}let xs=class extends z{constructor(){super(...arguments),this._route={page:"library"},this._libraryHref=Nr("library"),this._status=new C(this,Gt),this._currentTrackId=new C(this,ya),this._compact=new fr(this,hi),this._searchOpen=new C(this,xh),this._boxShown=new C(this,_v),this._boxCorner=new C(this,bv),this._target=this._route,this._started=!1,this._bars=new Map,this._handleRouteChange=()=>{dw();const t=Wo(),e=this._started?void 0:t2(t,{fresh:kb(),picksUp:Th(localStorage)!==void 0});if(e){V(e,{replace:!0});return}const r=s2();if(t==="/"){V(ur,{replace:!0});return}const i=(t===this._under?.path&&r===void 0?this._under.route:Id(t))??{page:"not-found"},s=i.page==="youtube"&&r!==void 0?{...i,reveal:r}:i;s.page==="library"&&(this._libraryHref=t),s.page!=="settings"&&(this._under={path:t,route:s});const n=this._started?this._transitionFor(this._target,s):void 0;this._started=!0,this._target=s,n?sw(n,()=>this._showTarget()):this._route=s},this._handlePageShow=t=>{t.persisted&&this._route.page!=="auth-callback"&&w.dispatch(nr())}}connectedCallback(){super.connectedCallback(),window.addEventListener("popstate",this._handleRouteChange),window.addEventListener("pageshow",this._handlePageShow),this._handleRouteChange(),this._route.page!=="auth-callback"&&w.dispatch(nr())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("popstate",this._handleRouteChange),window.removeEventListener("pageshow",this._handlePageShow),this._barSize?.disconnect(),this._bars.clear()}_transitionFor(t,e){if(this._status.value!=="connected"||t.page==="settings"||e.page==="settings")return;const r=Zm(t,e);return r||(Qm(t,e)&&this._currentTrackId.value!==void 0?"player":void 0)}async _showTarget(){this._route=this._target,await this.updateComplete,await ow(this)}willUpdate(){this.dataset.layout=this._compact.matches?"compact":"regular",this._boxFloats()?this.dataset.box=this._boxCorner.value:delete this.dataset.box}_boxFloats(){if(!this._boxShown.value||this._route.page==="auth-callback")return!1;const t=this._route.page==="settings";return(t?this._under?.route:this._route)?.page!=="player"||t||this._searchOpen.value}updated(){const t=new Map,e=this.querySelector("ms-top-bar");if(e&&t.set(e,"--ms-top-bar-height"),!(t.size===this._bars.size&&[...t.keys()].every(r=>this._bars.has(r)))){this._bars=t,this._barSize??=new ResizeObserver(r=>{for(const{target:i}of r){const s=this._bars.get(i);s&&this.style.setProperty(s,`${i.offsetHeight}px`)}}),this._barSize.disconnect();for(const r of t.keys())this._barSize.observe(r)}}render(){if(this._route.page==="auth-callback")return c`
                <main class="ms-shell ms-main">
                    <ms-auth-callback></ms-auth-callback>
                </main>
            `;const t=this._compact.matches,{page:e}=this._route,r=e==="settings",i=this._searchOpen.value,s=r?this._under?.route:this._route,n=t&&(r||i),o=c`
            <ms-tab-bar
                .active=${r||e==="not-found"?void 0:e}
                .libraryHref=${this._libraryHref}
                ?compact=${t}
                ?inert=${n}
            ></ms-tab-bar>
        `;return c`
            <ms-sheets></ms-sheets>
            <div class=${P({"ms-shell":!0,"rl-nowrap":!0,"rl-align-stretch":!0,"rl-column":t,"rl-row":!t})}>
                ${t?$:o}
                <div class="ms-content rl-column rl-width-fill rl-height-fill">
                    <ms-top-bar ?compact=${t} ?inert=${r}></ms-top-bar>
                    <div class="ms-stage rl-height-fill">
                        <main class="ms-main" ?inert=${r||i}>
                            <div class="ms-page">${R(s,a=>this._renderPage(a))}</div>
                        </main>
                        ${R(i,()=>c`<ms-search-overlay ?compact=${t}></ms-search-overlay>`)}
                        ${R(this._boxFloats(),()=>c`<ms-player-box></ms-player-box>`)}
                    </div>
                    ${R(r,()=>c`
                        <div class="ms-settings-overlay"><div class="ms-page"><ms-settings-page></ms-settings-page></div></div>
                    `)}
                </div>
                ${t?o:$}
            </div>
        `}_renderPage(t){if(this._status.value==="restoring")return c`
                <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
                    <wa-spinner class="ms-page-spinner"></wa-spinner>
                </div>
            `;switch(t.page){case"library":return c`<ms-library-page .route=${t}></ms-library-page>`;case"radio":return c`<ms-radio-source .radio=${t.radio} ?compact=${this._compact.matches}></ms-radio-source>`;case"youtube":return c`<ms-youtube-source .route=${t} ?compact=${this._compact.matches}></ms-youtube-source>`;case"playlists":return c`<ms-playlists-page .playlistId=${t.playlistId}></ms-playlists-page>`;case"player":return c`<ms-player-page></ms-player-page>`;case"not-found":return c`
                    <div class="rl-column rl-height-fill">
                        ${Kt({title:"Not found",back:{label:"Library",path:ur}})}
                        ${Ve("Nothing is at this address")}
                    </div>
                `;case"settings":case"auth-callback":return $}}};Va([D()],xs.prototype,"_route",2);Va([D()],xs.prototype,"_libraryHref",2);xs=Va([E("ms-app")],xs);Vm();Nm();Hm();J3();k3();A3();B3();Y3();ew();g3();Rv();o1();z3();export{_u as _};
