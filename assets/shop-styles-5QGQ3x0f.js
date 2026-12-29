import{o as e,t}from"./locale-BepPmUkw.js";import{Ai as n,Mi as r,Qn as i,Yi as a,Zi as o,aa as s,ca as c,ea as l,hi as u,ji as ee,na as d,oa as te,ra as ne,sa as f,tr as re}from"./library-S1VFp9Hc.js";import{a as p}from"./ownership-BbO7tlzN.js";import{c as m}from"./shop-api-BwrN19_0.js";function h(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function g(e,t,n){e.style.left=`${t.x-(n?.x??0)}px`,e.style.top=`${t.y-(n?.y??0)}px`,e.style.width=`${Math.max(0,t.width)}px`,e.style.height=`${Math.max(0,t.height)}px`}function _(e,t,n){n===void 0?e.style.removeProperty(t):e.style.setProperty(t,n)}function v(e,t,r,i=0){_(e,`--f${i}`,`var(${n(t,r,`image`)})`),_(e,`--fs${i}`,`var(${n(t,r,`slice`)})`),_(e,`--fw${i}`,`var(${n(t,r,`width`)})`),e.classList.add(`ks-frame`)}function y(e,t){ee(t).forEach((t,n)=>_(e,`--i${n+1}`,`var(${r(t)})`)),e.classList.add(`ks-ib`)}function b(e,t){_(e,`--i0`,t?`var(${r(t)})`:void 0),e.classList.toggle(`ks-tex`,t!==void 0)}var ie={bold:`var(--ks-shop-font-bold)`,medium:`var(--ks-shop-font-plain)`,default:`var(--ks-shop-font-plain)`};function ae(e,t){let n=t.name===`TextButton`?f(t):void 0,r=c(n?.states[0].textRender??a(t,`textRender`)),{align:i,valign:o}=te(t);e.style.setProperty(`--fz`,`${r.size}px`),e.style.setProperty(`--ff`,ie[r.face]),r.face!==`bold`&&(e.dataset.face=`plain`),e.dataset.align=i,e.dataset.valign=o,r.stroke&&(e.dataset.stroke=`true`);let[s,l]=(a(t,`stringPos`)??`0 0`).trim().split(/\s+/).map(Number);s&&e.style.setProperty(`--sx`,`${s}px`),l&&e.style.setProperty(`--sy`,`${l}px`),(n?n.states.map(e=>e.textColor):[`textColor`,`overTextColor`,`clickedTextColor`,`disabledTextColor`].map((e,n)=>a(t,e)===void 0&&n>0?void 0:d(a(t,e),`#ffffff`))).forEach((t,n)=>_(e,`--c${n}`,t));let u=n?.states[0].textColor2??d(a(t,`textColor2`),`#000000`);_(e,`--oc`,r.stroke?u:void 0),(a(t,`multiLine`)===`true`||a(t,`autoWrap`)===`true`)&&(e.dataset.wrap=`true`)}function x(e,t){let n=e.querySelector(`:scope > .ks-text`);n||(n=h(`span`,`ks-text`),e.prepend(n)),n.textContent=t.replaceAll(`|`,`
`)}function oe(e,t){e.setAttribute(`aria-label`,t),e.title=t}var se=new Set([`ImageButton`,`TextButton`,`ComboBox`]);function S(e){let t=se.has(e.name)?`button`:`div`,n=document.createElement(t);if(e.name===`Edit`){let t=h(`input`,`ks-edit-input`);t.type=`text`,t.autocomplete=`off`,t.spellcheck=!1;let r=Number(a(e,`maxChar`));Number.isInteger(r)&&r>0&&(t.maxLength=r),n.append(t)}n.className=`ks-bml ks-bml-${e.name}`;let r=a(e,`name`);r&&(n.dataset.name=r),n instanceof HTMLButtonElement&&(n.type=`button`),a(e,`visible`)===`false`&&(n.hidden=!0),a(e,`enable`)===`false`&&(n.dataset.inert=`true`);let i=a(e,`autoLoadImage`);i&&y(n,i);let o=a(e,`texture`)??a(e,`image`),c=l(e);if(e.name===`TextButton`){let t=f(e);for(let e=0;e<4;e++)v(n,t.frameName,e,e)}else c===`Bullet`?(n.classList.add(`ks-bullet`),n.style.backgroundColor=d(a(e,`color`),`#2a3750`)):c?v(n,c,0):o?b(n,o):a(e,`color`)&&(n.style.backgroundColor=d(a(e,`color`)));c&&o&&c!==`Bullet`&&b(n,o);let u=s(a(e,e.name===`CaptionWindow`?`caption`:`text`));return ae(n,e),e.name===`CaptionWindow`&&n.classList.add(`ks-caption-window`),u&&e.name!==`Edit`&&x(n,u),n}function C(e,t){let n=ne(l(e));if(!n)return{x:0,y:0,width:t.width,height:20};let r=o(e);return{x:n.left.width+r.x,y:r.y-1,width:t.width-n.left.width-n.right.width,height:n.caption.height}}function w(e){return e.querySelector(`.ks-edit-input`)}var T=class{layout;root;elements=new Map;element;bases=new Map;wrapper;constructor(e,t=e.root,n){this.layout=e,this.root=t;let r=(e,t,i)=>{let a=S(e);this.elements.set(e,a),this.bases.set(e,i),this.placeNode(e,a),t.append(a);let o=a instanceof HTMLButtonElement||a.tagName===`BUTTON`;for(let s of e.children)n?.(s)||r(s,o?t:a,o?i:e)},i=h(`div`,`ks-bml ks-bml-root`);this.wrapper=i,g(i,{...e.rect(t),x:0,y:0}),r(t,i,t);let a=this.elements.get(t);a.tagName===`BUTTON`?this.element=i:(a.remove(),a.style.left=`0px`,a.style.top=`0px`,this.element=a)}placeNode(e,t){let n=this.layout.rect(e),r=this.layout.rect(this.bases.get(e)??this.root);if(e===this.root?g(t,{...n,x:0,y:0}):g(t,n,r),e.name===`CaptionWindow`){let r=t.querySelector(`:scope > .ks-text`)??h(`span`,`ks-text`);r.parentNode||t.prepend(r),r.classList.add(`ks-caption-text`),g(r,C(e,n))}}relayout(e){this.layout=e,g(this.wrapper,{...e.rect(this.root),x:0,y:0});for(let[e,t]of this.elements)this.placeNode(e,t)}named(e){for(let[t,n]of this.elements)if(a(t,`name`)===e)return n;throw Error(`原版商店布局缺少 ${e}。`)}all(e){return[...this.elements].filter(([t])=>a(t,`name`)===e).map(([,e])=>e)}nodeOf(e){for(let[t,n]of this.elements)if(n===e)return t}},E={coupon:e(`点券`),lucci:e(`金币`),koin:e(`K币`)},D=`recommend`,O={recommend:e(`推荐`),kartBody:e(`卡丁车`),character:e(`角色`),equip:e(`装备`)},k={itemKart:e(`道具车`),speedKart:e(`竞速车`),character:e(`角色`),pet:e(`宠物`),flyingPet:e(`飞行宠物`),balloon:e(`气球`),headBand:e(`头饰`),goggle:e(`眼镜`),handGear:e(`手套`),color:e(`喷漆`),dye:e(`染色`),aura:e(`光环`),skidMark:e(`轨迹`),plate:e(`车牌`),etc:e(`其他`)},A=e(`全部`),ce={kart:e(`卡丁车`),character:e(`角色`),pet:e(`宠物`),flyingPet:e(`飞行宠物`),balloon:e(`气球`),headBand:e(`头饰`),goggle:e(`眼镜`),handGearL:e(`手套`),color:e(`喷漆`),dye:e(`染色`),aura:e(`光环`),skidMark:e(`轨迹`),plate:e(`车牌`),uniform:e(`服装`),decal:e(`贴花`),ridColor:e(`车手颜色`),slotBg:e(`车手栏背景`),headPhone:e(`耳机`),rpLucciBonus:e(`经验金币加成卡`),goItemSkinCard:e(`道具皮肤卡`),tachometer:e(`仪表盘`)},le={1:e(`PRO引擎以下`),2:e(`SR引擎`),3:e(`Z7引擎`),4:e(`HT引擎`),5:e(`HT+引擎`),6:e(`JIU引擎`),7:e(`X引擎`),8:e(`V1引擎`),9:e(`迅引擎`)};function ue(t){return t.kind===`kart`?t.kartType===1?e(`道具车`):t.kartType===2?e(`竞速车`):e(`卡丁车`):ce[t.kind]??e(`道具`)}function de(e){return e.kind===`kart`&&e.engineGrade!==void 0?le[e.engineGrade]:void 0}function j(e){return Math.floor(Number.isFinite(e)?e:0).toLocaleString(`en-US`)}function M(t){return t===0?e(`永久`):e(`{0}天`,{0:t})}function fe(t,n){if(t.count>1||n?.isAdditional){let n=e(`{0}个`,{0:t.count});return t.days===0?n:`${n}·${M(t.days)}`}return M(t.days)}function N(t){return e(`需要经验 {0}`,{0:j(t)})}var pe=864e5;function P(e,t){return p(e,t)??``}function F(e){let t=new Date(e),n=e=>String(e).padStart(2,`0`);return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`}function I(e){return!e||e===`recommand`?D:e}var L=[{mark:`new`,name:e(`新商品`)},{mark:`hot`,name:e(`热门商品`)},{mark:`discount`,name:e(`折扣`)}];function R(t){let n=new Set(t.items.flatMap(e=>e.marks??[])),r=L.filter(e=>n.has(e.mark)).map(t=>({id:t.mark,name:e(t.name)})),i=t.tabs.map(t=>({id:t.id,name:e(t.name||O[t.id]||t.id),subTabs:t.subTabs.length?[{id:`all`,name:A},...t.subTabs.map(t=>({id:t.id,name:e(t.name||k[t.id]||t.id)}))]:[]}));for(let e of t.items)i.some(t=>t.id===e.tab)||i.push({id:e.tab,name:O[e.tab]??e.tab,subTabs:[]});i.some(e=>e.id===`recommend`)||i.unshift({id:D,name:O.recommend,subTabs:[]});let a=i.findIndex(e=>e.id===D);return a>0&&i.unshift(...i.splice(a,1)),!i[0].subTabs.length&&r.length&&(i[0]={...i[0],subTabs:[{id:`all`,name:A},...r]}),i.map(e=>({...e,defaultSubTab:`all`}))}function z(t){return t.map(t=>{let n=[...t.allSubTab&&t.subTabs.length?[{id:`all`,name:e(t.allSubTab)}]:[],...t.subTabs.map(t=>({id:t.id,name:e(t.name||k[t.id]||t.id)}))],r=n[0]?.id??`all`,i=n.some(e=>e.id===`all`)?`all`:n.some(e=>e.id===t.defaultSubTab)?t.defaultSubTab:r;return{id:I(t.id),name:e(t.name||O[I(t.id)]||t.id),subTabs:n,defaultSubTab:i}})}e(`默认排序`),e(`最新上架`),e(`价格从低到高`),e(`价格从高到低`),e(`按名称`);function B(e,t){return`${e}:${t}`}function me(e){let t={};for(let n of e){let e=t[n.currency];(!e||n.price<e.price||n.price===e.price&&n.days===0&&e.days!==0)&&(t[n.currency]=n)}return t}function V(e){let t=e.marks??[];return t.includes(`new`)?0:t.includes(`hot`)?1:t.includes(`discount`)?2:e.recommend?.length?3:4}var H=typeof Intl<`u`?new Intl.Collator(t()):void 0,he=class{catalog;entries;tabs;mall;byKey=new Map;lists=new Map;sorted=new Map;constructor(e){this.catalog=e,this.mall=e.shopTabs.length>0,this.tabs=this.mall?z(e.shopTabs):R(e),this.entries=e.items.map((e,t)=>{let n={...e,name:u(e.category,e.itemId,e.name)},r=me(n.offers),i=n.offers[0].currency,a={item:n,key:B(n.category,n.itemId),order:t,search:`${n.name}\n${e.name}\n${n.internalId}`.toLowerCase(),named:n.name!==`${n.internalId} (${n.itemId})`,original:n.offers.some(e=>e.source===`original`),primaryCurrency:i,cheapest:r,shown:n.offers.find(e=>e.offerId===n.displayOfferId)??r[i]??n.offers[0]};return this.byKey.set(a.key,a),a}),this.mall?this.indexMall(e.shopTabs):this.indexTabs()}indexTabs(){for(let e of this.entries){this.add(e.item.tab,e),this.add(`${e.item.tab}/${e.item.subTab}`,e),(e.item.recommend?.length||e.item.marks?.some(e=>L.some(t=>t.mark===e)))&&this.add(D,e);for(let t of e.item.marks??[])this.add(`${D}/${t}`,e)}}indexMall(e){let t=new Map;for(let e of[...this.entries].sort(G(`default`,`all`))){let n=e.item.shopCategory;if(!n)continue;let r=t.get(n);r||t.set(n,r=[]),r.push(e)}let n=e=>[...new Set(e??[])].flatMap(e=>this.byKey.get(e)??[]),r=(e,t)=>e.item.shopSubCategories?.includes(t)??e.item.shopSubCategory===t,i=(e,t)=>{let n=new Set;return[...e,...t].filter(e=>!n.has(e.key)&&!!n.add(e.key))};for(let a of e){let e=I(a.id),o=e===`recommend`?[]:t.get(a.id)??[];if(!a.subTabs.length){this.lists.set(e,i(n(a.cardItems),o));continue}let s=[];for(let t of a.subTabs){let a=n(t.cardItems);s.push(...a),this.lists.set(`${e}/${t.id}`,i(a,o.filter(e=>r(e,t.id))))}this.lists.set(e,i(s,o))}}add(e,t){let n=this.lists.get(e);n||this.lists.set(e,n=[]),n.push(t)}entry(e,t){return this.byKey.get(B(e,t))}get(e){return this.byKey.get(e)}list(e,t=`all`){let n=t===`all`?e:`${e}/${t}`;return this.lists.get(n)??[]}sortedList(e,t,n,r){if(this.mall&&e!==void 0&&n==="default")return this.list(e,t);let i=`${e??`*`}|${e===void 0?``:t}|${n}|${n===`priceAsc`||n===`priceDesc`?r:``}`,a=this.sorted.get(i);return a||(a=[...e===void 0?this.entries:this.list(e,t)].sort(G(n,r)),this.sorted.set(i,a)),a}};function U(e,t=`all`){return t===`all`?e.shown:e.cheapest[t]}function W(e,t){return t.item.itemId-e.item.itemId||e.item.category-t.item.category||e.order-t.order}function G(e,t){switch(e){case`newest`:return W;case`name`:return(e,t)=>Number(t.named)-Number(e.named)||(H?H.compare(e.item.name,t.item.name):e.item.name<t.item.name?-1:+(e.item.name>t.item.name))||e.order-t.order;case`priceAsc`:case`priceDesc`:{let n=e===`priceAsc`?1:-1;return(e,r)=>{let i=U(e,t),a=U(r,t);return!i||!a?Number(!i)-Number(!a)||e.order-r.order:m.indexOf(i.currency)-m.indexOf(a.currency)||n*(i.price-a.price)||e.order-r.order}}default:return(e,t)=>V(e.item)-V(t.item)||Number(t.named)-Number(e.named)||Number(t.original)-Number(e.original)||W(e,t)}}function K(e){return[...e].slice(0,10).join(``)}function q(e){return K(e.trim()).trim().toLowerCase()}function ge(e=D){return{tab:e,subTab:`all`,search:``,sort:`default`,currency:`all`,hideOwned:!1}}function _e(e,t,n){let r=q(t.search),a=e.sortedList(r?void 0:t.tab,t.subTab,t.sort,t.currency),o=i();return!o.disabledVehicleIds.size&&!r&&t.currency===`all`&&!(t.hideOwned&&n)?a:a.filter(e=>(e.item.category!==3||re(e.item,o))&&(!r||e.search.includes(r))&&(t.currency===`all`||e.cheapest[t.currency]!==void 0)&&!(t.hideOwned&&n?.(e)))}function ve(e,t,n=3,r=3){let i=Math.ceil(e.length/n),a=Math.max(1,i-r+1),o=Math.min(a-1,Math.max(0,Math.floor(Number.isFinite(t)?t:0)));return{items:e.slice(o*n,(o+r)*n),line:o,lineCount:a,total:e.length}}var ye={owned:!1,permanent:!1,expiresAt:null,quantity:0};function be(e,t){let n=new Map;for(let r of e){if(r.systemKey||r.expiresAt!==null&&r.expiresAt<=t)continue;let e=B(r.category,r.itemId),i=n.get(e);(!i||i.expiresAt!==null&&(r.expiresAt===null||r.expiresAt>i.expiresAt))&&n.set(e,r)}return n}function xe(e,t,n,r){let i=t.get(B(e.category,e.itemId));return i&&(i.expiresAt===null||i.expiresAt>n)?{owned:!0,permanent:i.expiresAt===null,expiresAt:i.expiresAt,quantity:i.quantity}:r?.(e.category,e.itemId)?{owned:!0,permanent:!1,expiresAt:null,quantity:0}:ye}function Se(t,n,r){if(!n.owned)return``;if(t.isAdditional&&n.quantity>0){let t=e(`已拥有 {0}个`,{0:j(n.quantity)});return n.expiresAt===null?t:`${t}·${P(n.expiresAt,r)}`}return n.permanent?e(`已永久拥有`):n.expiresAt===null?e(`已拥有`):P(n.expiresAt,r)}function J(e,t){return t.owned&&t.permanent&&!e.isAdditional}function Y(e,t){return t.owned&&!t.permanent&&t.expiresAt!==null&&!e.isAdditional}function Ce(t,n,r,i){if(!Y(t,r))return;let a=e(`当前{0}`,{0:P(r.expiresAt,i)});return n.days===0?e(`{0}，兑换后变为永久`,{0:a}):e(`{0}，兑换后到期 {1}`,{0:a,1:F(Math.max(i,r.expiresAt)+n.days*pe)})}function X(t,n,r){let i=r.wallet?.[n.currency],a=i===void 0?void 0:i-n.price,o={offer:n,...i===void 0?{}:{balance:i,after:a}};return J(t,r.ownership)?{...o,blocked:`owned`,reason:e(`已永久拥有该道具，无需重复兑换`)}:n.minExp&&r.exp!==void 0&&r.exp<n.minExp?{...o,blocked:`exp`,reason:e(`经验不足，{0}`,{0:N(n.minExp)})}:a!==void 0&&a<0?{...o,blocked:`funds`,reason:e(`{0}不足`,{0:E[n.currency]})}:o}function we(e){let t=e=>e.days===0?2**53-1:e.days;return[...e.offers].sort((e,n)=>m.indexOf(e.currency)-m.indexOf(n.currency)||t(e)-t(n)||e.count-n.count||e.price-n.price)}function Te(e,t,n=`all`){let r=n===`all`?e.primaryCurrency:n,i=e.item.offers.filter(n=>!X(e.item,n,t).blocked),a=e=>e.reduce((e,t)=>!e||t.price<e.price?t:e,void 0);return a(i.filter(e=>e.currency===r))??a(i)??U(e,r)??e.item.offers[0]}var Z={kart:`<path d="M8 30h6l4-9h18l8 6h10a4 4 0 0 1 4 4v3H8z"/><path d="M22 21l3-6h8"/><circle cx="18" cy="36" r="5"/><circle cx="48" cy="36" r="5"/>`,character:`<circle cx="32" cy="15" r="9"/><path d="M16 44c1-10 8-15 16-15s15 5 16 15"/><path d="M25 13c3-4 11-4 14 0"/>`,pet:`<ellipse cx="32" cy="32" rx="10" ry="8"/><circle cx="19" cy="20" r="4"/><circle cx="27" cy="12" r="4"/><circle cx="37" cy="12" r="4"/><circle cx="45" cy="20" r="4"/>`,flyingPet:`<ellipse cx="32" cy="26" rx="7" ry="9"/><path d="M25 24C17 14 8 15 5 20c6 1 12 5 20 10"/><path d="M39 24c8-10 17-9 20-4-6 1-12 5-20 10"/><path d="M29 35l-2 6M35 35l2 6"/>`,balloon:`<ellipse cx="32" cy="17" rx="11" ry="13"/><path d="M30 30h4l-2 3z"/><path d="M32 33c-3 4 3 7 0 12"/>`,headBand:`<path d="M12 34c0-14 9-22 20-22s20 8 20 22"/><path d="M18 34c0-10 6-16 14-16s14 6 14 16"/><path d="M28 10l4-6 4 6"/>`,goggle:`<rect x="8" y="16" width="20" height="16" rx="7"/><rect x="36" y="16" width="20" height="16" rx="7"/><path d="M28 23h8M4 22h4M56 22h4"/>`,handGear:`<path d="M18 44V22a4 4 0 0 1 8 0v-8a4 4 0 0 1 8 0v8-4a4 4 0 0 1 8 0v8a4 4 0 0 1 8 0v8c0 6-5 10-10 10H18z"/>`,color:`<rect x="20" y="16" width="20" height="28" rx="3"/><path d="M24 16v-5h12v5"/><path d="M36 8h8M44 4v8M48 6l4-2M48 10l4 2"/>`,dye:`<path d="M32 6C26 16 20 23 20 31a12 12 0 0 0 24 0c0-8-6-15-12-25z"/><path d="M27 32a6 6 0 0 0 5 6"/>`,aura:`<ellipse cx="32" cy="34" rx="22" ry="7"/><path d="M32 6v8M20 12l4 6M44 12l-4 6"/><circle cx="32" cy="22" r="3"/>`,skidMark:`<path d="M6 38c10-12 20 4 30-8s16-14 22-12"/><path d="M6 30c10-12 20 4 30-8s16-14 22-12"/>`,plate:`<rect x="6" y="14" width="52" height="22" rx="4"/><path d="M14 25h10M30 25h6M42 25h8"/><circle cx="12" cy="18" r="1"/><circle cx="52" cy="18" r="1"/>`,etc:`<path d="M10 18l22-10 22 10v20L32 46 10 38z"/><path d="M10 18l22 10 22-10M32 28v18"/>`},Q={kart:`kart`,character:`character`,pet:`pet`,flyingPet:`flyingPet`,balloon:`balloon`,headBand:`headBand`,headPhone:`headBand`,goggle:`goggle`,handGearL:`handGear`,color:`color`,ridColor:`color`,dye:`dye`,aura:`aura`,skidMark:`skidMark`,plate:`plate`};function Ee(e){return e.kind===`kart`?`kart`:e.kind===`character`?`character`:e.kind===`pet`||e.kind===`flyingPet`?`pet`:e.tab===`equip`&&Q[e.kind]?`equip`:`etc`}function De(e){return`<svg class="ks-shop-art-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${Z[Q[e]??`etc`]}</svg>`}var Oe=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].map(([e,t])=>`${e}px ${t}px 0 var(--oc)`).join(`,`),$=(e,t)=>`
${e}::before{border-width:var(--fw${t},var(--fw0));border-image-source:var(--f${t},var(--f0));
  border-image-slice:var(--fs${t},var(--fs0));border-image-width:var(--fw${t},var(--fw0))}`,ke=`
.ks-shop{position:absolute;inset:0;z-index:3;overflow:hidden;pointer-events:none;color:#fff;
  --ks-shop-font-bold:"KartSim Shop SourceHanSansCN","Source Han Sans SC","Noto Sans CJK SC","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
  --ks-shop-font-plain:"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",sans-serif;
  font-family:var(--ks-shop-font-bold);font-weight:700;font-size:12px;line-height:1.25;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.ks-shop *,.ks-shop *::before,.ks-shop *::after{box-sizing:border-box}
.ks-shop:focus{outline:none}
.ks-shop [hidden]{display:none!important}
.ks-shop :focus-visible{outline:2px solid #ffe66b;outline-offset:1px}
.ks-shop-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ks-shop-stage{position:absolute;left:0;top:0;width:var(--ks-shop-w,1920px);height:1080px;transform-origin:0 0;
  transform:scale(var(--ks-shop-scale,1));pointer-events:none}

/* MqShopStage scene: the lobby world behind, the rider and kart on the left. */
.ks-shop-scene{position:absolute;left:0;top:0;width:100%;height:calc(1080px - var(--ks-shop-taskbar,0px));
  overflow:hidden;pointer-events:auto;background:linear-gradient(180deg,#7fb7e2 0%,#a9d1ef 46%,#cfd8de 47%,#9aa7b2 100%)}
.ks-shop-scene[data-backdrop=lobby]{background:none}
.ks-shop-scene[data-backdrop=still]{background:#0b1426}
.ks-shop-backdrop{position:absolute;left:0;top:0;width:100%}
.ks-shop-rider{position:absolute;overflow:visible;pointer-events:auto;touch-action:none;cursor:grab}
.ks-shop-rider:active{cursor:grabbing}
.ks-shop-rider-view{position:absolute;inset:0;transform-origin:50% 60%}
.ks-shop-rider-view>canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}

/* The lobby top bar the host draws when the lobby's own is not in view (ui/lobby-top-bar). */
.ks-shop-topbar{position:absolute;left:0;top:0;width:100%;container-type:size;pointer-events:none;
  font-weight:400;font-size:16px;line-height:normal;text-align:left}
.ks-shop-topbar .ks-lobby-top{pointer-events:auto}

/* Original BML nodes. */
.ks-bml{position:absolute;margin:0;padding:0;border:0;background:transparent;color:var(--c0,#fff);
  font:inherit;text-align:left;pointer-events:none;-webkit-appearance:none;appearance:none}
.ks-shop :is(button.ks-bml,.ks-edit-input,.ks-shop-card,.ks-shop-grid,.ks-shop-scroll,[data-name=shopItems],.ks-shop-spend){pointer-events:auto}
button.ks-bml{cursor:pointer}
button.ks-bml:disabled{cursor:default}
.ks-bml[data-inert=true]{pointer-events:none}
.ks-text{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:flex-start;
  padding:var(--sy,0px) 0 0 var(--sx,0px);font-family:var(--ff,var(--ks-shop-font-bold));font-size:var(--fz,12px);
  font-weight:700;line-height:1.25;white-space:pre;overflow:visible;color:inherit;pointer-events:none}
.ks-bml[data-align=center]>.ks-text{justify-content:center;text-align:center}
.ks-bml[data-align=right]>.ks-text{justify-content:flex-end;text-align:right}
.ks-bml[data-valign=center]>.ks-text{align-items:center}
.ks-bml[data-wrap=true]>.ks-text{white-space:pre-wrap;word-break:break-all;display:block}
.ks-bml[data-stroke=true]>.ks-text{text-shadow:${Oe};letter-spacing:1.5px}
/* The CN FtFonts sit their glyphs a little lower in a top-aligned box than CSS does. */
.ks-bml[data-valign=top]>.ks-text{transform:translateY(2px)}
.ks-bml[data-face=plain]>.ks-text{font-weight:400}
button.ks-bml:hover:not(:disabled,[aria-disabled=true]){color:var(--c1,var(--c0,#fff))}
button.ks-bml:active:not(:disabled,[aria-disabled=true]){color:var(--c2,var(--c0,#fff))}
button.ks-bml:disabled,.ks-bml[aria-selected=true]{color:var(--c3,var(--c0,#fff))}
button.ks-bml[aria-disabled=true]>.ks-text{opacity:.55}
.ks-tex{background:var(--i0) 0 0/100% 100% no-repeat}
.ks-ib{background:var(--i1) center/auto no-repeat}
button.ks-ib:hover:not(:disabled){background-image:var(--i2,var(--i1))}
button.ks-ib:active:not(:disabled){background-image:var(--i3,var(--i1))}
button.ks-ib:disabled{background-image:var(--i4,var(--i1))}
.ks-frame::before{content:"";position:absolute;inset:0;pointer-events:none;border-style:solid;border-color:transparent;
  border-width:var(--fw0);border-image-source:var(--f0);border-image-slice:var(--fs0);border-image-width:var(--fw0);
  border-image-repeat:stretch;z-index:-1}
.ks-frame{isolation:isolate}
${$(`button.ks-frame:hover:not(:disabled,[aria-selected=true])`,1)}
${$(`button.ks-frame:active:not(:disabled,[aria-selected=true])`,2)}
${$(`button.ks-frame:disabled`,3)}
${$(`.ks-frame[aria-selected=true]`,3)}
.ks-bullet{border-radius:0}
.ks-caption-text{right:auto;bottom:auto;align-items:center;justify-content:center;color:#fff}
.ks-bml-Edit>.ks-edit-input{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0 6px;border:0;background:transparent;
  color:#2a3750;font:400 12px/22px var(--ks-shop-font-plain);outline:none;-webkit-user-select:text;user-select:text}

/* Plain fallbacks while (or when) the original art is missing. */
.ks-shop:not([data-art]) [data-name=shopItems]{background:rgba(32,38,48,.92);box-shadow:inset 0 0 0 2px #0e1218}
.ks-shop:not([data-art]) .ks-shop-card{background:#f2f5fa;box-shadow:inset 0 30px 0 #ffde00,inset 0 0 0 1px #8a95a6}
.ks-shop:not([data-art]) .ks-shop-card[data-currency=lucci]{box-shadow:inset 0 30px 0 #5fb2f5,inset 0 0 0 1px #8a95a6}
.ks-shop:not([data-art]) .ks-shop-card[data-currency=koin]{box-shadow:inset 0 30px 0 #9ad04e,inset 0 0 0 1px #8a95a6}
.ks-shop:not([data-art]) .ks-shop-dialog{background:#eef2f7;color:#2a3750}

/* Tabs: the selected tab and sub-tab show their disabled (clicked) state; empty ones are dimmed. */
.ks-shop-tab[aria-disabled=true]{cursor:default}
.ks-shop-subtab>.ks-text{overflow:hidden}
.ks-shop-subtab[aria-disabled=true]{cursor:default}

/* Card grid (itemList GridSelectorDivLoad). */
.ks-shop-grid{overflow:visible}
.ks-shop-card{position:absolute;width:230px;height:194px;background:var(--i1) 0 0/100% 100% no-repeat;pointer-events:auto}
.ks-shop-card:is(:hover,:has(:focus-visible),[data-active=true]){background-image:var(--i2,var(--i1))}
.ks-shop-card[data-pressed=true]{background-image:var(--i3,var(--i1))}
.ks-shop-card[data-owned=forever]{background-image:var(--i4,var(--i1))}
.ks-shop-card-face{inset:0;width:100%!important;height:100%!important;left:0!important;top:0!important;background:none!important}
.ks-shop-card-face>.ks-text{left:6px;right:6px;overflow:hidden;text-overflow:ellipsis;display:block;text-align:center;
  padding-top:var(--sy,10px);white-space:nowrap}
.ks-shop-card .ks-card-action{visibility:hidden}
.ks-shop-card:is(:hover,:has(:focus-visible),[data-active=true]) .ks-card-action{visibility:visible}
.ks-shop-card:is(:hover,:has(:focus-visible),[data-active=true]) .ks-card-price-row{visibility:hidden}
.ks-shop-card .ks-card-detail{z-index:1}
.ks-shop-art{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#7c8aa0;pointer-events:none}
.ks-shop-art-icon{width:64px;height:48px;opacity:.8}
.ks-shop-art[data-preview=ready]>.ks-shop-art-icon{display:none}
.ks-shop-art>canvas{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
/* Card ItemWindows draw karts smaller than the garage card camera frames them. */
.ks-shop-card .ks-shop-art[data-group=kart]>canvas{transform:translate(-50%,-50%) scale(.82)}
.ks-shop-art-kind{position:absolute;left:0;right:0;bottom:2px;text-align:center;font:400 12px var(--ks-shop-font-plain);color:#7c8aa0}
.ks-shop-art[data-preview=ready]>.ks-shop-art-kind{display:none}
/* eventTag: the mark's two frames alternate; a discount flag carries its N折 (discountVal). */
.ks-shop-mark{position:absolute;left:0;top:0;background:var(--mark) 0 0/200% 100% no-repeat;animation:ks-shop-blink .8s steps(1) infinite}
@keyframes ks-shop-blink{50%{background-position:100% 0}}
.ks-shop-mark-label>.ks-text{white-space:nowrap;letter-spacing:2px}
.ks-card-price-row .ks-text{white-space:nowrap}

/* The grid's scrollbar (itemListBar). */
.ks-shop-scroll-thumb{position:absolute;left:0;width:100%;pointer-events:auto;cursor:pointer}

/* Search (searchBtn, searchEdit, searchEditTooltip). */
[data-name=searchEditTooltip]>.ks-text{padding:6px 8px;color:#fff;white-space:normal}

/* Status over the grid: loading, errors, nothing found. */
.ks-shop-status{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;
  pointer-events:auto;color:#dfe6f0;font-size:16px;text-align:center}
.ks-shop-status-button{position:relative!important;width:132px;height:42px}
.ks-shop-spinner{width:36px;height:36px;border-radius:50%;border:4px solid rgba(255,255,255,.25);border-top-color:#ffe66b;animation:ks-shop-spin 1s linear infinite}
@keyframes ks-shop-spin{to{transform:rotate(360deg)}}

/* Tooltip (shopCardTip). */
.ks-shop-tooltip{z-index:5;pointer-events:none}
.ks-shop-tip-flow{position:absolute;display:flex;flex-direction:column;gap:5px}
.ks-shop-tip-flow>*{position:relative!important;left:auto!important;top:auto!important;height:auto!important}
.ks-shop-tip-flow .ks-text{position:relative;display:block;white-space:pre-wrap;word-break:break-all;inset:auto}
.ks-shop-tip-stocks .ks-text{position:relative;display:block;white-space:pre}
.ks-shop-tip-owned{color:#8be28b;font-size:12px;white-space:pre-wrap}

/* 累计消费活动 (tcCashWindow@zz at tcCashWndPos). */
.ks-shop-spend{z-index:1}
.ks-shop-spend-step{position:absolute;width:80px;height:80px}
.ks-shop-spend-step button.ks-bml:disabled{cursor:default}
.ks-shop-spend-item .ks-shop-art{color:#a7b6cf}
.ks-shop-spend-item .ks-shop-art-icon{width:44px;height:33px;opacity:.9}
.ks-shop-spend-item .ks-shop-art>canvas{max-width:70px;max-height:70px}

/* Toast. */
.ks-shop-toast{position:absolute;left:990px;top:521px;width:520px;min-height:52px;z-index:6;display:flex;align-items:center;
  justify-content:center;padding:14px 22px;text-align:center;font-size:16px;color:#fff;opacity:0;transition:opacity .2s;pointer-events:none}
.ks-shop-toast[data-show=true]{opacity:1}
.ks-shop-toast>span{position:relative}

/* Modal layer (dialog2_buyItem), over the whole screen. */
.ks-shop-modal-layer{position:absolute;left:0;top:0;width:100%;height:1080px;z-index:10;pointer-events:none}
.ks-shop-modal{pointer-events:auto}
.ks-shop-dialog{pointer-events:auto}
.ks-shop-dialog .ks-shop-art{inset:0}
.ks-shop-dialog-name>.ks-text{right:0;overflow:hidden;text-overflow:ellipsis;display:block;line-height:20px}
.ks-shop-dialog-amount{color:rgb(42,55,80)}
.ks-shop-dialog-amount[data-negative=true]{color:#ff4545}
.ks-shop-dialog-note[data-warning=true]{color:#e0452b}
.ks-shop-dialog-message>.ks-text{white-space:pre-wrap}
.ks-shop-dialog-message[data-kind=error]{color:#e0452b}
.ks-shop-dialog-message[data-kind=success]{color:#1a7f37}
.ks-shop-dialog-message[data-kind=busy]{color:#486aa3}
.ks-shop-combo>.ks-text{padding-left:8px;padding-right:28px;overflow:hidden;color:#2a3750;font-size:14px}
.ks-shop-combo-arrow{position:absolute;right:3px;top:3px;width:20px;height:20px;pointer-events:none}
.ks-shop-combo-arrow-icon{position:absolute;left:2px;top:2px;width:16px;height:16px;background:var(--ks-i-dropDownButton) 0 0/64px 32px no-repeat}
.ks-shop-combo-list{position:absolute;z-index:3;overflow-y:auto;overflow-x:hidden;pointer-events:auto;padding:6px 6px}
.ks-shop-combo-list::-webkit-scrollbar{width:8px}
.ks-shop-combo-list::-webkit-scrollbar-thumb{background:#9aa9c0;border-radius:4px}
.ks-shop-combo-option{position:relative!important;display:block;width:100%!important;height:22px!important;left:auto!important;top:auto!important}
.ks-shop-combo-option>.ks-text{padding-left:6px;font-size:13px;color:#3c3c3c;font-weight:400;font-family:var(--ks-shop-font-plain)}
.ks-shop-combo-option[aria-selected=true]::before{border-width:var(--fw1);border-image-source:var(--f1);border-image-slice:var(--fs1);border-image-width:var(--fw1)}
.ks-shop-combo-option[data-blocked]:not([data-blocked=""])>.ks-text{color:#c0392b}
@media (prefers-reduced-motion:reduce){.ks-shop-mark,.ks-shop-spinner{animation:none}.ks-shop-toast{transition:none}}
`;export{S as A,J as C,_e as D,xe as E,oe as F,y as I,x as L,h as M,g as N,Ce as O,v as P,b as R,we as S,Se as T,be as _,D as a,q as b,K as c,U as d,de as f,fe as g,N as h,E as i,w as j,T as k,Te as l,F as m,Ee as n,he as o,j as p,De as r,I as s,ke as t,ge as u,ue as v,Y as w,X as x,ve as y};