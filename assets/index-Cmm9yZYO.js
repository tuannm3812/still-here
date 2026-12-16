(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={name:`Still Here`,wordmark:`brand/wordmark.svg`,tagline:`Sponsor the pets who wait longest for a home.`,logo:`brand/mark.svg`,favicon:`brand/favicon.svg`,event:`PetFinder.my – AI Fur Good, Kaggle hackathon entry`},t=[[307,`Mixed breed`],[20,`Beagle`],[60,`Chihuahua`],[69,`Cocker Spaniel`],[76,`Dalmatian`],[78,`Dobermann`],[103,`German Shepherd`],[109,`Golden Retriever`],[119,`Husky`],[128,`Jack Russell Terrier`],[141,`Labrador Retriever`],[152,`Miniature Pinscher`],[179,`Poodle`],[189,`Rottweiler`],[195,`Schnauzer`],[205,`Shih Tzu`],[213,`Spitz`],[218,`Terrier (other)`]],n=[[266,`Domestic short hair`],[265,`Domestic medium hair`],[264,`Domestic long hair`],[241,`Abyssinian`],[243,`American Shorthair`],[247,`Bengal`],[251,`British Shorthair`],[254,`Calico`],[276,`Maine Coon`],[283,`Oriental Shorthair`],[285,`Persian`],[289,`Russian Blue`],[292,`Siamese`],[299,`Tabby`],[303,`Tortoiseshell`],[306,`Tuxedo`]],r={mixed_breed_id:307,breeds:[...t.map(([e,t])=>({id:e,type:1,name:t})),...n.map(([e,t])=>({id:e,type:2,name:t})),{id:-1,type:1,name:`Another breed`},{id:-1,type:2,name:`Another breed`}],colours:[{id:1,name:`Black`},{id:2,name:`Brown`},{id:3,name:`Golden`},{id:4,name:`Yellow`},{id:5,name:`Cream`},{id:6,name:`Grey`},{id:7,name:`White`}],states:[{id:41336,name:`Johor`},{id:41325,name:`Kedah`},{id:41367,name:`Kelantan`},{id:41401,name:`Kuala Lumpur`},{id:41415,name:`Labuan`},{id:41324,name:`Melaka`},{id:41332,name:`Negeri Sembilan`},{id:41335,name:`Pahang`},{id:41327,name:`Penang`},{id:41330,name:`Perak`},{id:41380,name:`Perlis`},{id:-2,name:`Putrajaya`},{id:41345,name:`Sabah`},{id:41342,name:`Sarawak`},{id:41326,name:`Selangor`},{id:41361,name:`Terengganu`}]};function i(e,t){let n={},r=e;for(let e of t.categorical){let i=r[e];n[e]=t.levels[e].includes(i)?i:null}for(let e of[`Age`,`Quantity`,`Fee`,`VideoAmt`,`PhotoAmt`])n[e]=r[e];let i=(e.Description??``).trim();n.desc_words=i===``?0:i.split(/\s+/).length;let a=(e.Name??``).trim().toLowerCase();n.name_given=Number(a!==``&&!new RegExp(t.no_name_pattern).test(a));let o=e.Breed1,s=e.Breed2;return n.breed_mixed=Number(o===t.mixed_breed_id||s!==0&&s!==o),n}function a(e){let t=Math.max(...e),n=e.map(e=>Math.exp(e-t)),r=n.reduce((e,t)=>e+t,0);return n.map(e=>e/r)}function o(e,t){let n=t.features;return t.lightgbm.feature_names.map(t=>{let r=e[t];return n.categorical.includes(t)?r===null?NaN:n.levels[t].indexOf(r):Number(r)})}function s(e,t){let n=e.root;for(;n>=0;){let r=e.nodes[n],i=t[r.f],a;r.cat?a=!Number.isNaN(i)&&i>=0&&r.t.includes(Math.trunc(i)):(Number.isNaN(i)&&r.miss!==`NaN`&&(i=0),a=r.miss===`Zero`&&Math.abs(i)<=1e-35||r.miss===`NaN`&&Number.isNaN(i)?r.dl:i<=r.t),n=a?r.l:r.r}return e.leaves[-n-1]}function c(e,t){let n=t.logistic_regression,r=[];for(let t of n.onehot){let n=e[t.feature],i=Array(t.columns.length).fill(0),a=t.infrequent.length>0;n!==null&&t.columns.includes(n)?(i[t.columns.indexOf(n)]=1,a&&i.push(0)):a&&i.push(1),r.push(...i)}return n.numeric.forEach((t,i)=>{r.push((Math.log1p(Number(e[t]))-n.mean[i])/n.scale[i])}),a(n.coef.map((e,t)=>e.reduce((e,t,n)=>e+t*r[n],0)+n.intercept[t]))}function l(e,t){let n=i(e,t.features),r=function(e,t){let{trees:n,num_class:r}=t.lightgbm,i=o(e,t),c=Array(r).fill(0);return n.forEach((e,t)=>{c[t%r]+=s(e,i)}),a(c)}(n,t),l=c(n,t),u=t.blend.LightGBM,d=t.blend[`logistic regression`],f=r.map((e,t)=>u*e+d*l[t]),p=function(e,t){return a(e.map((e,n)=>t.weights[n]*Math.log(Math.max(e,1e-15))+t.offsets[n]))}(f,t.calibration);return{lightgbm:r,logistic:l,blend:f,served:p,band:function(e,t){let n=e.reduce((e,t,n)=>e+n*t,0);return[...t].sort((e,t)=>e-t).filter(e=>n>=e).length}(p,t.cuts)}}var u=[0,4,19,60.5,180],d=[`Same day`,`1 to 7 days`,`8 to 30 days`,`31 to 90 days`,`Over 100 days`];function f(e){return e.reduce((e,t,n)=>e+t*u[n],0)}function p(e,t,n=30){let r=f(e),i=t/n;return{expectedDays:r,months:r/n,monthlyRm:t,wholeStayRm:i*r,firstMonthRm:i*Math.min(r,n)}}function ee(e,t,n){if(e.shelter_override&&n&&n>0)return n;let r=e.scenarios.find(e=>e.id===t)??e.scenarios.find(t=>t.id===e.default);if(!r)throw Error(`care-cost config has no default scenario`);return r.monthly_rm}function te(e,t){let n=[];return t&&e.Breed1!==void 0&&!t.breeds.includes(e.Breed1)&&n.push(`This breed is not one the model learned, so the estimate is less reliable. If the pet is a mix, choose Mixed breed.`),t&&e.State!==void 0&&!t.states.includes(e.State)&&n.push(`The model has no listings from this state, so the estimate is less reliable.`),e.PhotoAmt===0&&n.push(`No photos yet. For pets without photos the model understates long waits, so the real need is probably higher. Add a photo.`),(e.Description??``).trim()===``&&n.push(`No description. The estimate is less reliable without one: write a few lines about the pet.`),n}function m(e){let t=Math.round(e*2)/2;return t<.5?`under 2 weeks`:`about ${Number.isInteger(t)?t.toFixed(0):t.toFixed(1)} ${t===1?`month`:`months`}`}function h(e){return`RM ${Math.round(e).toLocaleString(`en-MY`)}`}async function g(e){let t=await fetch(e);if(!t.ok)throw Error(`Could not load ${e} (${t.status})`);return await t.json()}async function ne(e=``){let[t,n,i,a]=await Promise.all([g(`model/model.json`),g(`model/manifest.json`),g(`config/care-cost.json`),g(`demo/pets.json`)]);return{model:t,manifest:n,care:i,labels:r,shelters:a.shelters,seedPets:a.pets.filter(t=>!function(e){let t=new URLSearchParams(e).get(`hide`)??``;return new Set(t.split(`,`).map(e=>e.trim()).filter(Boolean))}(e).has(t.id))}}var re=new Map;function ie(e,t){return[...e.seedPets.map(e=>({...e,userListed:!1})),...t.listings.map(e=>({id:e.id,shelter:e.shelter,form:e.form,userListed:!0}))].map(n=>{let r=e.shelters.find(e=>e.id===n.shelter)??e.shelters[0],i=t.overrides[n.id]??null,a=function(e,t,n){let r=e+JSON.stringify(t),i=re.get(r);return i||(i=l(t,n),re.set(r,i)),i}(n.id,n.form,e.model),o=ee(e.care,t.scenario,i),s=t.pledges.filter(e=>e.petId===n.id&&e.status===`active`).reduce((e,t)=>e+t.monthlyRm,0);return{id:n.id,shelter:r,form:n.form,prediction:a,need:p(a.served,o,e.care.days_per_month),pledgedMonthlyRm:s,adopted:t.adopted.includes(n.id),userListed:n.userListed,override:i}})}var ae={Gender:1,Color1:1,MaturitySize:2,FurLength:1,Vaccinated:3,Dewormed:3,Sterilized:3,Health:1,Age:12},_={Age:[0,300],Fee:[0,3e3],PhotoAmt:[0,30]};function v(e){if(e===void 0||e.trim()===``)return null;let t=Number(e);return Number.isFinite(t)?Math.round(t):null}function y(e,[t,n]){return Math.min(n,Math.max(t,e))}function oe(e,t){let n={},r=t=>v(e[t])??ae[t],i=v(e.Type)===2?2:1,a=v(e.Breed1);a!==null&&t.breeds.has(a)||(n.Breed1=`Choose the main breed. Pick Mixed Breed if unsure.`);let o=v(e.State);o!==null&&t.states.has(o)||(n.State=`Choose the state where the pet is.`);let s=(e.Name??``).trim().slice(0,60);s===``&&(n.Name=`Give the pet a name so donors can find it.`);let c=v(e.Breed2)??0;return{form:{Type:i,Breed1:a??0,Breed2:c===a?0:c,Gender:r(`Gender`),Color1:r(`Color1`),Color2:v(e.Color2)??0,Color3:v(e.Color3)??0,MaturitySize:r(`MaturitySize`),FurLength:r(`FurLength`),Vaccinated:r(`Vaccinated`),Dewormed:r(`Dewormed`),Sterilized:r(`Sterilized`),Health:r(`Health`),State:o??0,Age:y(r(`Age`),_.Age),Quantity:1,Fee:y(v(e.Fee)??0,_.Fee),VideoAmt:0,PhotoAmt:y(v(e.PhotoAmt)??0,_.PhotoAmt),Name:s,Description:(e.Description??``).slice(0,2e3)},errors:n}}var b=5e3;function x(e){let t=(e??``).trim();if(t===``)return{value:null};let n=Number(t);return!Number.isFinite(n)||n<1||n>5e3?{value:null,error:`Enter a monthly cost from RM 1 to RM ${b.toLocaleString(`en-MY`)}, or leave it empty.`}:{value:Math.round(n)}}var S={type:0,state:0,age:`any`,size:`any`,budgetRm:0};function se(e,t){let n=1;return t.age===`young`&&e.ageMonths>12&&(n*=.6),t.age===`adult`&&e.ageMonths<=12&&(n*=.6),t.size===`small`&&e.size>2&&(n*=.6),t.size===`large`&&e.size<3&&(n*=.6),t.budgetRm>0&&t.budgetRm<e.monthlyRm/4&&(n*=.8),n}function ce(e,t){if(e.adopted||t.type!==0&&e.type!==t.type||t.state!==0&&e.state!==t.state)return 0;let n=1-(e.monthlyRm<=0?1:Math.min(1,e.pledgedMonthlyRm/e.monthlyRm)),r=e.expectedDays*(.05+.95*n);return se(e,t)*r}function le(e,t){return e.map(e=>({c:e,s:ce(e,t)})).filter(e=>e.s>0).sort((e,t)=>t.s-e.s||e.c.id.localeCompare(t.c.id)).map(e=>e.c)}var C={pledgesPerSession:5,maxMonthlyPledgeRm:500,listingsPerSession:3,resetHours:24},w=`still-here.demo.v1`;function T(e,t){return{version:1,startedAt:e.toISOString(),scenario:t,pledges:[],listings:[],adopted:[],overrides:{},payouts:[]}}function ue(e,t,n){try{let n=e.getItem(w);if(n){let e=JSON.parse(n),r=t.getTime()-new Date(e.startedAt).getTime();if(e.version===1&&r<C.resetHours*36e5)return e}}catch{}return T(t,n)}function de(e,t,n,r,i){let a=e.pledges.find(e=>e.key===r);if(a)return{ok:!0,pledge:a,duplicate:!0};if(e.adopted.includes(t))return{ok:!1,reason:`This pet has been adopted.`};if(!Number.isFinite(n)||n<1)return{ok:!1,reason:`Choose an amount of at least RM 1.`};if(n>C.maxMonthlyPledgeRm)return{ok:!1,reason:`The demo caps a pledge at RM ${C.maxMonthlyPledgeRm} a month.`};if(e.pledges.length>=C.pledgesPerSession)return{ok:!1,reason:`The demo allows ${C.pledgesPerSession} pledges per session. It resets after ${C.resetHours} hours.`};let o={id:`pl-${e.pledges.length+1}`,key:r,petId:t,monthlyRm:Math.round(n),createdAt:i.toISOString(),status:`active`};return e.pledges.push(o),{ok:!0,pledge:o,duplicate:!1}}function et(e,t){e.adopted.includes(t)||e.adopted.push(t);let n=e.pledges.filter(e=>e.petId===t&&e.status===`active`);for(let e of n)e.status=`stopped_adopted`;return n}function tt(e,t,n){if(e.payouts.some(e=>e.month===n))return[];let r=e.pledges.filter(e=>e.status===`active`).map((e,r)=>({id:`po-${n}-${r+1}`,shelter:t(e.petId),petId:e.petId,amountRm:e.monthlyRm,month:n}));return e.payouts.push(...r),r}function nt(e,t,n){n===null?delete e.overrides[t]:e.overrides[t]=n}function E(e){return e.listings.length<C.listingsPerSession}function D(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}var rt=[``,`Male`,`Female`,`Mixed`],it=[`Not sure`,`Small`,`Medium`,`Large`,`Extra large`],at=[`Not sure`,`Short`,`Medium`,`Long`],O=[``,`Yes`,`No`,`Not sure`],ot=[`Not sure`,`Healthy`,`Minor injury`,`Serious injury`],st=[`#22A884`,`#2A788E`,`#3B528B`,`#472D7B`,`#440154`],k={1:`#2E3440`,2:`#7A4E2D`,3:`#C8902E`,4:`#D9B44A`,5:`#E6D3AE`,6:`#8A93A0`,7:`#F4F4F2`};function A(e,t){return e.breeds.find(e=>e.id===t)?.name??`Unknown breed`}function j(e,t){return e.states.find(e=>e.id===t)?.name??`Unknown state`}function M(e){if(e<12)return`${e} ${e===1?`month`:`months`}`;let t=Math.floor(e/12),n=e%12,r=`${t} ${t===1?`year`:`years`}`;return n?`${r} ${n} mo`:r}function N(e,t){return[t.Type===2?`Cat`:`Dog`,A(e,t.Breed1),M(t.Age),rt[t.Gender]??``].filter(Boolean).join(`, `)}function P(e,t,n=!1){let r=k[e.Color1]??`#B0B7C3`,i=k[e.Color2]??r,a=e.Color1===7||e.Color1===5?`#A9B7CC`:`none`,o=e.Type===2?`<path d="M22 30 L28 8 L40 24 Z M78 30 L72 8 L60 24 Z" fill="${r}" stroke="${a}"/>`:`<ellipse cx="22" cy="40" rx="10" ry="20" fill="${i}" stroke="${a}" transform="rotate(18 22 40)"/>
         <ellipse cx="78" cy="40" rx="10" ry="20" fill="${i}" stroke="${a}" transform="rotate(-18 78 40)"/>`;return`<svg class="avatar" viewBox="0 0 100 100" width="${t}" height="${t}" aria-hidden="true">
    ${n?`<circle cx="50" cy="52" r="47" fill="none" stroke="#4B3B8F" stroke-width="4"/>`:``}
    ${o}
    <circle cx="50" cy="54" r="32" fill="${r}" stroke="${a}"/>
    <ellipse cx="62" cy="44" rx="11" ry="9" fill="${i}" opacity="${i===r?0:.9}"/>
    <circle cx="39" cy="50" r="3.6" fill="#071B3B"/>
    <circle cx="61" cy="50" r="3.6" fill="#071B3B"/>
    <ellipse cx="50" cy="63" rx="5" ry="3.6" fill="#071B3B"/>
  </svg>`}function F(e,t,n={}){let r=Math.max(1,Math.ceil(e-1e-9)),i=[];for(let n=0;n<r;n++){let r=Math.min(1,e-n),a=Math.max(0,Math.min(1,t));i.push(`<span class="month" style="--w:${r.toFixed(3)}"><span class="month-fill" style="--f:${a.toFixed(3)}"></span></span>`)}let a=n.label??`${e.toFixed(1)} months of expected care, ${Math.round(t*100)}% of the monthly cost covered by sponsors`;return`<div class="strip${n.compact?` compact`:``}" role="img" aria-label="${D(a)}">${i.join(``)}</div>`}function I(e){return`<div class="bands" role="table" aria-label="Chance of each wait before adoption">${e.map((e,t)=>{let n=Math.round(e*100);return`<div class="band-row">
        <span class="band-label">${d[t]}</span>
        <span class="band-track"><span class="band-bar" style="width:${(e*100).toFixed(1)}%;background:${st[t]}"></span></span>
        <span class="band-pct">${n}%</span>
      </div>`}).join(``)}</div>`}function ct(e,t){let n=e.pledgedMonthlyRm/e.need.monthlyRm;return`<a class="pet-row" href="#/pet/${D(e.id)}">
    ${P(e.form,64,e.pledgedMonthlyRm>0)}
    <span class="pet-row-text">
      <span class="pet-name">${D(e.form.Name)}</span>
      <span class="pet-meta">${D(N(t,e.form))}. ${D(e.shelter.name)}, ${D(j(t,e.form.State))}</span>
      ${F(e.need.months,n,{compact:!0})}
    </span>
    <span class="pet-row-need">
      <span class="need-top">${L(n,26)}<span class="need-months">${(Math.round(e.need.months*2)/2).toFixed(1)}</span></span>
      <span class="need-unit">months of care</span>
    </span>
  </a>`}var lt=0;function L(e,t=28){let n=Math.max(0,Math.min(1,e)),r=`bowl-${++lt}`,i=80-34*n,a=`${Math.round(n*100)}% of monthly care covered`;return`<svg class="bowl" viewBox="8 14 84 72" width="${t}" height="${Math.round(t*.86)}" role="img" aria-label="${a}">
    <defs><clipPath id="${r}"><path d="M14 46 H86 A36 34 0 0 1 14 46 Z"/></clipPath></defs>
    <path d="M14 46 H86 A36 34 0 0 1 14 46 Z" fill="#EFE9FF"/>
    <rect x="0" y="${i.toFixed(1)}" width="100" height="${(80-i+1).toFixed(1)}" fill="#4B3B8F" clip-path="url(#${r})"/>
    <path d="M14 46 H86 A36 34 0 0 1 14 46 Z" fill="none" stroke="#071B3B" stroke-width="6" stroke-linejoin="round"/>
    ${n>=1?`<circle cx="50" cy="26" r="8" fill="#4B3B8F"/>`:``}
  </svg>`}var R,z,B={...S},V=()=>document.getElementById(`main`);function H(){try{return window.localStorage}catch{return null}}var ut=!0;function U(){let e=H(),t=e!==null&&function(e,t){try{return e.setItem(w,JSON.stringify(t)),!0}catch{return!1}}(e,z);if(t===ut)return;ut=t;let n=document.getElementById(`storage-note`);n&&(n.hidden=t)}function dt(){return{breeds:R.model.features.levels.Breed1,states:R.model.features.levels.State}}function W(){return ie(R,z)}function G(e){return W().find(t=>t.id===e)}function en(e){return e.map(e=>({id:e.id,type:e.form.Type,state:e.form.State,ageMonths:e.form.Age,size:e.form.MaturitySize,expectedDays:e.need.expectedDays,monthlyRm:e.need.monthlyRm,pledgedMonthlyRm:e.pledgedMonthlyRm,adopted:e.adopted}))}function tn(){return`<fieldset class="care-switch"><legend>Care cost used for every pet</legend>${R.care.scenarios.map(e=>`<label class="seg"><input type="radio" name="scenario" value="${D(e.id)}" ${e.id===z.scenario?`checked`:``}/>
        <span>${D(e.label)}, ${h(e.monthly_rm)} a month</span></label>`).join(``)}</fieldset>`}function nn(e){V().querySelectorAll(`input[name="scenario"]`).forEach(t=>t.addEventListener(`change`,()=>{z.scenario=t.value,U(),e()}))}function K(e,t){return e.map(e=>`<option value="${D(e.id)}" ${String(e.id)===String(t)?`selected`:``}>${D(e.name)}</option>`).join(``)}function q(){let t=le(en(W()),B),n=new Map(W().map(e=>[e.id,e])),r=t.map(e=>ct(n.get(e.id),R.labels)).join(``),i=[{id:0,name:`Any state`},...R.labels.states];V().innerHTML=`
  <section class="hero">
    <h1>Some pets wait months for a home. Their care can't wait.</h1>
    <p class="lede">${D(e.name)} estimates how long each pet is likely to stay in a shelter, turns that wait into months of care, and lets you sponsor the pets who wait longest.</p>
  </section>
  <section class="find">
    <form class="quiz" id="quiz" aria-label="Match me with a pet">
      <label>Species<select name="type">${K([{id:0,name:`Dogs and cats`},{id:1,name:`Dogs`},{id:2,name:`Cats`}],B.type)}</select></label>
      <label>State<select name="state">${K(i,B.state)}</select></label>
      <label>Age<select name="age">${K([{id:`any`,name:`Any age`},{id:`young`,name:`Up to 1 year`},{id:`adult`,name:`Over 1 year`}],B.age)}</select></label>
      <label>Size<select name="size">${K([{id:`any`,name:`Any size`},{id:`small`,name:`Small or medium`},{id:`large`,name:`Large`}],B.size)}</select></label>
      <label>Monthly budget (RM)<input name="budget" type="number" min="0" max="${C.maxMonthlyPledgeRm}" inputmode="numeric" value="${B.budgetRm||``}" placeholder="Any"/></label>
    </form>
    ${tn()}
    <h2 class="list-head">${t.length?`${t.length} pets, longest expected wait first`:`No pets match`}</h2>
    ${t.length?`<div class="pet-list">${r}</div>`:`<p class="empty">No pet matches these choices. Try any state or both species.</p>`}
  </section>`;let a=document.getElementById(`quiz`);a.addEventListener(`change`,()=>{let e=new FormData(a);B={type:Number(e.get(`type`)),state:Number(e.get(`state`)),age:e.get(`age`),size:e.get(`size`),budgetRm:Math.max(0,Number(e.get(`budget`))||0)},q()}),nn(q)}function rn(e){let t=e.need.months,n=[];return e.form.PhotoAmt<3&&n.push({label:`With 3 photos`,form:{...e.form,PhotoAmt:3}}),e.form.Sterilized!==1&&n.push({label:`If sterilised`,form:{...e.form,Sterilized:1}}),e.form.Vaccinated!==1&&n.push({label:`If vaccinated`,form:{...e.form,Vaccinated:1}}),n.length?`<section class="panel">
    <h3>What the model would estimate if</h3>
    <ul class="whatif">${n.map(e=>{let n=f(l(e.form,R.model).served)/30,r=n-t,i=Math.abs(r)<.05?`about the same`:`${r<0?`−`:`+`}${Math.abs(r).toFixed(1)} months`;return`<li><span>${D(e.label)}</span><span>${n.toFixed(1)} months <em>(${i})</em></span></li>`}).join(``)}</ul>
    <p class="fine">This shows how the model's estimate responds, learned from 2019 listings. It is an association, not evidence that the change makes adoption faster.</p>
  </section>`:``}function J(e){let t=G(e);if(!t)return $();let n=t.pledgedMonthlyRm/t.need.monthlyRm,r=te(t.form,dt()).map(e=>`<p class="caution">${D(e)}</p>`).join(``),i=t.form,a=[[`Breed`,[A(R.labels,i.Breed1),i.Breed2?A(R.labels,i.Breed2):``].filter(Boolean).join(` and `)],[`Age`,M(i.Age)],[`Size`,it[i.MaturitySize]??`Not sure`],[`Fur`,at[i.FurLength]??`Not sure`],[`Vaccinated`,O[i.Vaccinated]??`Not sure`],[`Dewormed`,O[i.Dewormed]??`Not sure`],[`Sterilised`,O[i.Sterilized]??`Not sure`],[`Health`,ot[i.Health]??`Not sure`],[`Adoption fee`,i.Fee?h(i.Fee):`Free`]],o=t.override?` The shelter set this pet's care at ${h(t.override)} a month.`:``;V().innerHTML=`
  <article class="pet">
    <header class="pet-head">
      ${P(i,132,t.pledgedMonthlyRm>0)}
      <div>
        <h1>${D(i.Name)}</h1>
        <p class="pet-meta">${D(N(R.labels,i))}. ${D(t.shelter.name)} <span class="verified" title="Shelter verification is simulated in this demo">verified (demo)</span>, ${D(j(R.labels,i.State))}</p>
        ${t.adopted?`<p class="adopted">Adopted. Thank you to everyone who sponsored ${D(i.Name)}.</p>`:``}
      </div>
    </header>

    <section class="headline">
      <p class="headline-text">${t.adopted?`${D(i.Name)} has a home. The estimate was <strong>${m(t.need.months)}</strong> of care.`:`${D(i.Name)}'s estimated wait: <strong>${m(t.need.months)}</strong> of care before adoption.`}</p>
      ${F(t.need.months,n)}
      <p class="strip-key with-bowl">${L(n,34)}<span>Each block is one month of care. Violet shows the share sponsors cover: ${h(t.pledgedMonthlyRm)} of ${h(t.need.monthlyRm)} a month.</span></p>
      <dl class="need-figures">
        <div><dt>Whole stay</dt><dd>${h(t.need.wholeStayRm)}</dd></div>
        <div><dt>Each month</dt><dd>${h(t.need.monthlyRm)}</dd></div>
        <div><dt>Expected days</dt><dd>${Math.round(t.need.expectedDays)}</dd></div>
      </dl>
      <p class="fine">A planning estimate at ${h(t.need.monthlyRm)} a month (${D(function(){let e=R.care.scenarios.find(e=>e.id===z.scenario);return e?e.label.toLowerCase():`food only`}())}).${o} Not a measured cost or a promise of when ${D(i.Name)} will be adopted.</p>
      ${t.adopted?``:`<a class="button primary" href="#/sponsor/${D(t.id)}">Sponsor ${D(i.Name)}</a>`}
    </section>

    ${r}
    ${tn()}

    <div class="two-col">
      <section class="panel">
        <h3>Chance of each wait</h3>
        ${I(t.prediction.served)}
        <p class="fine">Model ${D(R.manifest.model_version)}, computed in your browser from this listing.</p>
      </section>
      ${rn(t)}
    </div>

    <section class="panel">
      <h3>About ${D(i.Name)}</h3>
      <p>${i.Description.trim()?D(i.Description):`<em>No description yet.</em>`}</p>
      <dl class="facts">${a.map(([e,t])=>`<div><dt>${D(e)}</dt><dd>${D(t)}</dd></div>`).join(``)}</dl>
      <p class="fine">Illustration: demo pets are synthetic and have no photos. The listing says ${i.PhotoAmt} ${i.PhotoAmt===1?`photo`:`photos`}, which the model uses.</p>
    </section>
  </article>`,nn(()=>J(e))}function Y(e,t=``){let n=G(e);if(!n)return $();if(n.adopted)return J(e);let r=n.need.monthlyRm,i=[...new Set([.25,.5,1].map(e=>Math.max(1,Math.round(r*e))))].filter(e=>e<=C.maxMonthlyPledgeRm),a=Math.max(0,r-n.pledgedMonthlyRm),o=crypto.randomUUID();V().innerHTML=`
  <section class="checkout">
    <p class="sandbox">Sandbox. Nothing is charged: this demo records a simulated pledge in your browser only.</p>
    <div class="checkout-head">${P(n.form,72,!0)}<h1>Sponsor ${D(n.form.Name)}</h1></div>
    <p>${D(n.form.Name)}'s care costs about ${h(r)} a month. ${n.pledgedMonthlyRm>0?`Sponsors cover ${h(n.pledgedMonthlyRm)} of it so far${a>0?`, so ${h(a)} is still open`:`, so the month is covered`}.`:`No one sponsors it yet.`} Your gift goes to ${D(n.shelter.name)} each month until ${D(n.form.Name)} is adopted, then we suggest the next pet.</p>
    <form id="pay" class="pay" novalidate>
      <fieldset class="amounts"><legend>Monthly amount</legend>
        ${i.map((e,t)=>`<label class="seg"><input type="radio" name="amount" value="${e}" ${t===i.length-1?`checked`:``}/>
              <span>${h(e)} <small>${e>=r?`a full month of care`:`${Math.round(e/r*100)}% of a month`}</small></span></label>`).join(``)}
        <label class="seg other"><input type="radio" name="amount" value="other"/><span>Other <input name="other" type="number" min="1" max="${C.maxMonthlyPledgeRm}" inputmode="numeric" aria-label="Other monthly amount in RM"/></span></label>
      </fieldset>
      <input type="hidden" name="key" value="${o}"/>
      ${t?`<p class="error" role="alert">${D(t)}</p>`:``}
      <button class="button primary" type="submit">Confirm simulated pledge</button>
      <p class="fine">Demo limits: ${C.pledgesPerSession} pledges per session, up to ${h(C.maxMonthlyPledgeRm)} a month each; the session resets after ${C.resetHours} hours.</p>
    </form>
  </section>`;let s=document.getElementById(`pay`);s.querySelector(`input[name="other"]`)?.addEventListener(`focus`,()=>{s.querySelector(`input[value="other"]`).checked=!0}),s.addEventListener(`submit`,t=>{t.preventDefault();let r=new FormData(s),i=r.get(`amount`),a=Number(i===`other`?r.get(`other`):i),o=s.querySelector(`button`);o.disabled=!0;let c=de(z,n.id,a,String(r.get(`key`)),new Date);if(!c.ok)return Y(e,c.reason);U(),history.replaceState(null,``,`#/pet/${n.id}`),an(n.id,c.pledge.id)})}function an(e,t){let n=G(e),r=z.pledges.find(e=>e.id===t),i=n.pledgedMonthlyRm/n.need.monthlyRm;V().innerHTML=`
  <section class="checkout receipt">
    <p class="sandbox">Sandbox receipt. No money moved.</p>
    <div class="checkout-head">${P(n.form,96,!0)}<h1>You're sponsoring ${D(n.form.Name)}</h1></div>
    <p>${h(r.monthlyRm)} a month to ${D(n.shelter.name)}, recorded ${new Date(r.createdAt).toLocaleString(`en-MY`)}.</p>
    ${F(n.need.months,i)}
    <p class="strip-key with-bowl">${L(i,34)}<span>Sponsors now cover ${Math.round(Math.min(1,i)*100)}% of ${D(n.form.Name)}'s monthly care.</span></p>
    <dl class="facts"><div><dt>Reference</dt><dd>${D(r.id)}</dd></div><div><dt>Checkout key</dt><dd class="key">${D(r.key.slice(0,8))}</dd></div></dl>
    <p><a class="button" href="#/">Find another pet</a> <a class="button" href="#/shelter">See the shelter view</a></p>
  </section>`}var X={};function Z(e,t,n,r=1){return t.map((t,i)=>{let a=String(i+r);return`<label class="seg"><input type="radio" name="${e}" value="${a}" ${n===a?`checked`:``}/><span>${D(t)}</span></label>`}).join(``)}function on(){let e=X,t=e.Type===`2`?2:1,n=e=>e===-1?2:+![307,266,265,264].includes(e),r=R.labels.breeds.filter(e=>e.type===t).sort((e,t)=>n(e.id)-n(t.id)||e.name.localeCompare(t.name)),i=(e,t)=>`<option value="">${t}</option>`+K(r,e),a=(e,t)=>`<option value="">${t}</option>`+K(R.labels.colours,e),o=!E(z);V().innerHTML=`
  <section class="list">
    <h1>List a pet</h1>
    <p class="lede">Fill in what you know today. The estimate on the right updates as you type, computed in this browser; nothing is sent anywhere.</p>
    ${o?`<p class="error">The demo allows ${C.listingsPerSession} new listings per session. It resets after ${C.resetHours} hours.</p>`:``}
    <div class="list-grid">
      <form id="listing" class="listing" novalidate>
        <fieldset><legend>Pet</legend>
          <div class="segs">${Z(`Type`,[`Dog`,`Cat`],String(t))}</div>
          <label>Name<input name="Name" maxlength="60" value="${D(e.Name??``)}" required/></label>
          <span class="err" data-for="Name"></span>
          <label><span>Main breed <span class="req">required</span></span><select name="Breed1" required>${i(e.Breed1??``,`Choose a breed`)}</select></label>
          <span class="err" data-for="Breed1"></span>
          <label>Second breed<select name="Breed2">${i(e.Breed2??``,`None`)}</select></label>
          <label>Age in months<input name="Age" type="number" min="0" max="300" inputmode="numeric" value="${D(e.Age??``)}" placeholder="12"/></label>
          <div class="segs" role="group" aria-label="Gender"><span class="seg-label">Gender</span>${Z(`Gender`,[`Male`,`Female`],e.Gender??``)}</div>
        </fieldset>
        <fieldset><legend>Looks</legend>
          <label>Main colour<select name="Color1">${a(e.Color1??``,`Not sure`)}</select></label>
          <label>Second colour<select name="Color2">${a(e.Color2??``,`None`)}</select></label>
          <div class="segs" role="group" aria-label="Size when grown"><span class="seg-label">Size grown</span>${Z(`MaturitySize`,it.slice(1,4),e.MaturitySize??``)}</div>
          <div class="segs" role="group" aria-label="Fur length"><span class="seg-label">Fur length</span>${Z(`FurLength`,at.slice(1),e.FurLength??``)}</div>
        </fieldset>
        <fieldset><legend>Health</legend>
          <div class="segs" role="group" aria-label="Vaccinated"><span class="seg-label">Vaccinated</span>${Z(`Vaccinated`,[`Yes`,`No`,`Not sure`],e.Vaccinated??``)}</div>
          <div class="segs" role="group" aria-label="Dewormed"><span class="seg-label">Dewormed</span>${Z(`Dewormed`,[`Yes`,`No`,`Not sure`],e.Dewormed??``)}</div>
          <div class="segs" role="group" aria-label="Sterilised"><span class="seg-label">Sterilised</span>${Z(`Sterilized`,[`Yes`,`No`,`Not sure`],e.Sterilized??``)}</div>
          <div class="segs" role="group" aria-label="Health"><span class="seg-label">Health</span>${Z(`Health`,ot.slice(1),e.Health??``)}</div>
        </fieldset>
        <fieldset><legend>Listing</legend>
          <label>Shelter<select name="shelter">${K(R.shelters,e.shelter??R.shelters[0].id)}</select></label>
          <label><span>State <span class="req">required</span></span><select name="State" required><option value="">Choose a state</option>${K(R.labels.states,e.State??``)}</select></label>
          <span class="err" data-for="State"></span>
          <label>Adoption fee (RM)<input name="Fee" type="number" min="0" max="3000" inputmode="numeric" value="${D(e.Fee??``)}" placeholder="0"/></label>
          <label>Number of photos<input name="PhotoAmt" type="number" min="0" max="30" inputmode="numeric" value="${D(e.PhotoAmt??``)}" placeholder="0"/></label>
          <label>Description<textarea name="Description" rows="4" maxlength="2000">${D(e.Description??``)}</textarea></label>
          <label>Monthly care cost for this pet (RM, optional)<input name="override" type="number" min="1" max="${b}" step="1" inputmode="numeric" value="${D(e.override??``)}" placeholder="Leave empty to use ${h(R.care.scenarios.find(e=>e.id===z.scenario)?.monthly_rm??43)}"/></label>
          <span class="err" data-for="override"></span>
        </fieldset>
        <button class="button primary" type="submit" ${o?`disabled`:``}>Publish listing</button>
      </form>
      <aside class="estimate" id="estimate" aria-live="polite"></aside>
    </div>
  </section>`;let s=document.getElementById(`listing`),c={breeds:new Set(R.labels.breeds.map(e=>e.id)),states:new Set(R.labels.states.map(e=>e.id))},u=()=>{let e={};return new FormData(s).forEach((t,n)=>e[n]=String(t)),Object.assign(X,e),e},d=e=>{let t=u(),{form:n,errors:r}=oe(t,c),i=x(t.override);i.error&&(r.override=i.error),s.querySelectorAll(`.err`).forEach(t=>{let n=r[t.dataset.for];t.textContent=e&&n?n:``});let a=document.getElementById(`estimate`);if([`Breed1`,`State`].filter(e=>r[e]).length)return a.innerHTML=`<h3>Estimate</h3><p class="empty">Choose the main breed and the state to see an estimate. The estimate is unreliable without them.</p>`,{pet:n,errors:r};let o=l(n,R.model).served,d=x(t.override).value??R.care.scenarios.find(e=>e.id===z.scenario)?.monthly_rm??43,f=p(o,d,R.care.days_per_month);return a.innerHTML=`<h3>Estimate for ${D(n.Name||`this pet`)}</h3>
      <p class="headline-text small">Estimated wait: ${m(f.months)} of care before adoption</p>
      ${F(f.months,0)}
      <dl class="need-figures"><div><dt>Whole stay</dt><dd>${h(f.wholeStayRm)}</dd></div><div><dt>Each month</dt><dd>${h(d)}</dd></div></dl>
      ${I(o)}
      ${te(n,dt()).map(e=>`<p class="caution">${D(e)}</p>`).join(``)}`,{pet:n,errors:r}};s.addEventListener(`input`,()=>d(!1)),s.addEventListener(`change`,e=>{let t=e.target;if(t.name===`Type`)return X.Breed1=``,X.Breed2=``,u(),X.Type=t.value,X.Breed1=``,X.Breed2=``,on();d(!1)}),s.addEventListener(`submit`,e=>{e.preventDefault();let{pet:t,errors:n}=d(!0);if(Object.keys(n).length||!E(z)){if(!E(z))return;s.querySelector(`.err:not(:empty)`)?.previousElementSibling?.querySelector(`select, input`)?.focus();return}let r=u(),i=`new-${z.listings.length+1}`;z.listings.push({id:i,shelter:r.shelter||R.shelters[0].id,form:t,createdAt:new Date().toISOString()}),nt(z,i,x(r.override).value),U();for(let e of Object.keys(X))delete X[e];location.hash=`#/pet/${i}`}),d(!1)}function Q(e=``){let t=W(),n=t.map(e=>{let t=Math.round(Math.min(1,e.pledgedMonthlyRm/e.need.monthlyRm)*100);return`<tr class="${e.adopted?`is-adopted`:``}">
        <td><a href="#/pet/${D(e.id)}">${D(e.form.Name)}</a>${e.userListed?` <span class="tag">new</span>`:``}</td>
        <td>${D(e.shelter.name)}</td>
        <td class="num">${e.need.months.toFixed(1)}</td>
        <td class="num"><input class="cost" type="number" min="1" max="${b}" step="1" data-pet="${D(e.id)}" value="${e.override??``}" placeholder="${h(e.need.monthlyRm).replace(`RM `,``)}" aria-label="Monthly care cost for ${D(e.form.Name)} in RM"/></td>
        <td class="num">${h(e.pledgedMonthlyRm)}</td>
        <td class="num"><span class="cov">${L(t/100,22)}${t}%</span></td>
        <td>${e.adopted?`Adopted`:`<button class="button small" data-adopt="${D(e.id)}">Mark adopted</button>`}</td>
      </tr>`}).join(``),r=z.pledges.filter(e=>e.status===`stopped_adopted`),i=le(en(t),S)[0],a=i?t.find(e=>e.id===i.id):void 0,o=new Date().toISOString().slice(0,7),s=z.payouts.map(e=>`<tr><td>${D(e.month)}</td><td>${D(R.shelters.find(t=>t.id===e.shelter)?.name??e.shelter)}</td><td>${D(G(e.petId)?.form.Name??e.petId)}</td><td class="num">${h(e.amountRm)}</td></tr>`).join(``);V().innerHTML=`
  <section class="shelter">
    <h1>Shelter view</h1>
    <p class="lede">Need against pledges for every pet. Set a pet's own monthly cost when its care costs more, for example after an injury. Shelter accounts are simulated in this demo.</p>
    ${e?`<p class="notice" role="status">${e}</p>`:``}
    ${r.length&&a?`<p class="notice">Sponsors of adopted pets were offered ${D(a.form.Name)} next, the open pet with the longest expected wait. <a href="#/sponsor/${D(a.id)}">Sponsor ${D(a.form.Name)}</a></p>`:``}
    <div class="table-wrap"><table>
      <thead><tr><th>Pet</th><th>Shelter</th><th class="num">Months</th><th class="num">Cost a month (RM)</th><th class="num">Pledged a month</th><th class="num">Covered</th><th></th></tr></thead>
      <tbody>${n}</tbody>
    </table></div>
    <h2>Payout ledger</h2>
    <p>Payouts are simulated: one ledger row per active pledge, once a month.</p>
    <button class="button" id="payout">Run the ${D(o)} payout (simulated)</button>
    ${s?`<div class="table-wrap"><table><thead><tr><th>Month</th><th>Shelter</th><th>Pet</th><th class="num">Amount</th></tr></thead><tbody>${s}</tbody></table></div>`:`<p class="empty">No payouts yet. Sponsor a pet, then run the payout.</p>`}
    <p><button class="button quiet" id="reset">Reset this demo session</button></p>
  </section>`,V().querySelectorAll(`[data-adopt]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.adopt,n=et(z,t);U(),Q(`${D(G(t)?.form.Name??t)} is marked adopted. ${n.length} ${n.length===1?`pledge`:`pledges`} stopped.`)})),V().querySelectorAll(`input.cost`).forEach(e=>e.addEventListener(`change`,()=>{let t=x(e.value);if(t.error)return Q(t.error);nt(z,e.dataset.pet,t.value),U(),Q(t.value===null?`Monthly cost cleared. The pet uses the chosen scenario again.`:`Monthly cost saved. The pet's need is updated.`)})),document.getElementById(`payout`).addEventListener(`click`,()=>{let e=tt(z,e=>G(e)?.shelter.id??``,o);U(),Q(e.length?`${e.length} simulated payout ${e.length===1?`row`:`rows`} written for ${o}.`:`The ${o} payout has already run, or there are no active pledges.`)}),document.getElementById(`reset`).addEventListener(`click`,()=>{try{H()?.removeItem(w)}catch{}z=T(new Date,R.care.default),U(),Q(`Demo session reset.`)})}function sn(){let e=R.manifest,t=R.care.scenarios.map(e=>`<tr><td>${D(e.label)}${e.id===R.care.default?` (default)`:``}</td><td class="num">${h(e.monthly_rm)}</td><td>${D(e.derivation)}</td><td>${D(e.source)}, retrieved ${D(e.retrieved)}</td></tr>`).join(``);V().innerHTML=`
  <section class="how">
    <h1>How it works</h1>
    <ol class="steps">
      <li><h3>A shelter lists a pet</h3><p>Breed and state are required: without them the estimate moves a lot. Everything runs in your browser.</p></li>
      <li><h3>The model estimates the wait</h3><p>A blend of gradient-boosted trees and logistic regression, trained on 2019 adoption-speed labels, gives the chance of each of five wait bands.</p></li>
      <li><h3>The wait becomes months of care</h3><p>Expected days = the sum of each band's chance × its days (${u.join(`, `)}), with the open-ended band capped at 180 days. Months of care × the monthly cost gives the whole-stay need.</p></li>
      <li><h3>Donors sponsor the longest waits</h3><p>The matcher ranks pets by expected wait and lowers a pet as sponsors cover its monthly care, so one pet does not take every gift.</p></li>
    </ol>
    <h2>Model card</h2>
    <dl class="facts wide">
      <div><dt>Served model</dt><dd>${D(e.model_version)}, from notebook ${D(e.notebook)}</dd></div>
      <div><dt>Trained on</dt><dd>${D(e.trained_on)}</dd></div>
      <div><dt>Hold-out</dt><dd>${e.holdout.profiles.toLocaleString(`en`)} profiles grouped by rescuer: log loss ${e.holdout.served_log_loss.toFixed(3)}, quadratic weighted kappa ${e.holdout.served_qwk.toFixed(3)}</dd></div>
      <div><dt>Note</dt><dd>${D(e.holdout.note)}</dd></div>
    </dl>
    <h2>Care cost scenarios</h2>
    <div class="table-wrap"><table><thead><tr><th>Scenario</th><th class="num">A month</th><th>How</th><th>Source</th></tr></thead><tbody>${t}</tbody></table></div>
    <h2>What the numbers are not</h2>
    <ul class="limits">
      <li>The labels are adoption speed in 2019 listings, in bands. No real number of days was observed, so expected days and months of care are scenario estimates.</li>
      <li>The cap of 180 days is an assumption. Rankings barely move with it; totals do.</li>
      <li>The what-if panel shows associations the model learned, not proof that a change speeds adoption.</li>
      <li>For pets with no photos the model understates long waits.</li>
      <li>Pets, shelters, pledges and payouts in this demo are synthetic or simulated. No competition photo or profile appears here, and the site makes no request to any adoption platform.</li>
    </ul>
  </section>`}function $(){V().innerHTML=`<section><h1>Pet not found</h1><p>This pet is not in this demo session. It may have been reset after ${C.resetHours} hours.</p><p><a class="button" href="#/">Find a pet</a></p></section>`}function cn(){document.title=`${e.name}: sponsor a long-stayer`;let t=document.querySelector(`link[rel="icon"]`);t&&(t.href=e.favicon),document.getElementById(`brand`).innerHTML=`<img src="${e.logo}" alt="" width="30" height="30"/><img class="wordmark" src="${e.wordmark}" alt="${D(e.name)}" height="26"/>`,document.getElementById(`brand`).setAttribute(`aria-label`,`${e.name}, home`),document.getElementById(`event`).textContent=e.event}function ln(){let[,e,t]=location.hash.replace(/^#/,``).split(`/`);switch(document.querySelectorAll(`.nav a`).forEach(t=>{let n=t.getAttribute(`href`).replace(/^#\//,``);t.toggleAttribute(`aria-current`,n===(e??``))}),window.scrollTo(0,0),e??``){case``:return q();case`pet`:return J(decodeURIComponent(t??``));case`sponsor`:return Y(decodeURIComponent(t??``));case`list`:return on();case`shelter`:return Q();case`how`:return sn();default:return $()}}(async function(){cn();try{R=await ne(location.search)}catch(e){V().innerHTML=`<section><h1>The demo could not load</h1><p>${D(e.message)}. Reload the page to try again.</p></section>`;return}let e=H();z=e?ue(e,new Date,R.care.default):T(new Date,R.care.default),U(),window.addEventListener(`hashchange`,ln),ln()})();