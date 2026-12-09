import{listSimProfiles as v,upsertSimProfile as T,deleteSimProfile as M,getActiveSimProfileId as h,setActiveSimProfileId as S,createEmptySimProfile as $,getSimProfileMember as k,SIM_PROFILE_EQUIP_SLOTS as E,SIM_PROFILE_MAX_COUNT as b}from"./sim-profile-store.js?v=V1.80.1193";let L={};function P(t={}){L=t||{}}function g(t){const e=L[t];if(typeof e!="function")throw new Error(`Missing sim profile manager API: ${t}`);return e}function o(...t){return g("escapeHtml")(...t)}function F(...t){return g("localize")(...t)}function x(){try{return g("getAllCharacters")()||[]}catch{return[]}}function A(t){try{return g("getCharacterById")(t)}catch{return null}}function I(t){try{return g("getCharacterDisplayName")(t)}catch{return String(t?.name||t?.id||"")}}const O={head:"\u5934\u90E8",body:"\u8EAB\u4F53",hand:"\u624B\u90E8",foot:"\u811A\u90E8"},U=["R","SR","SSR"],_=[["","\u65E0\u9B54\u65B9"],["RESILIENCE","\u9057\u8FF9\u5DE8\u718A\u9B54\u65B9\uFF08\u6362\u5F39\u901F\u5EA6\uFF09"],["BASTION","\u6218\u672F\u5DE8\u718A\u9B54\u65B9\uFF08\u8865\u5F39\uFF09"],["WINGMAN","\u6218\u672F\u4FC3\u8FDB\u9B54\u65B9\uFF08\u5F39\u5BB9\uFF09"],["ASSAULT","\u9057\u8FF9\u7A81\u51FB\u9B54\u65B9\uFF08\u547D\u4E2D\u7387\uFF09"],["ONSLAUGHT","\u6218\u672F\u7A81\u51FB\u9B54\u65B9\uFF08\u84C4\u529B\u4F24\u5BB3\uFF09"],["QUANTUM","\u9057\u8FF9\u91CF\u5B50\u9B54\u65B9\uFF08\u7206\u88C2\u8FDB\u5EA6\uFF09"],["ADJUTANT","\u9057\u8FF9\u4FC3\u8FDB\u9B54\u65B9\uFF08\u84C4\u529B\u901F\u5EA6\uFF09"],["VIGOR","\u4F53\u529B\u795E\u5668\u9B54\u65B9\uFF08\u6700\u5927\u4F53\u529B\uFF09"],["ENDURANCE","\u9057\u8FF9\u5F3A\u97E7\u9B54\u65B9\uFF08\u9632\u5FA1\u529B\uFF09"],["HEALING","\u9057\u8FF9\u6CBB\u7597\u9B54\u65B9\uFF08\u6CBB\u7597\u91CF\uFF09"],["TEMPERING","\u9057\u8FF9\u56DE\u706B\u9B54\u65B9\uFF08\u51CF\u4F24\uFF09"],["ASSIST","\u9057\u8FF9\u8F85\u52A9\u9B54\u65B9\uFF08\u4F4E\u8840\u4F53\u529B\uFF09"],["DESTRUCTION","\u9057\u8FF9\u6BC1\u706D\u9B54\u65B9\uFF08\u96F6\u4EF6\u4F24\u5BB3\uFF09"],["PIERCING","\u9057\u8FF9\u7A7F\u900F\u9B54\u65B9\uFF08\u7A7F\u900F\u4F24\u5BB3\uFF09"]],p=(t,e,r,s)=>`<input type="number" data-mgr-member="${t}" value="${o(e)}" min="${r}" max="${s}" step="1" />`;function H(t){const e=[];for(let r=0;r<b;r+=1){const s=t[r];if(!s){e.push(`
        <div class="sim-profile-slot is-empty">
          <span class="sim-profile-slot-index">#${r+1}</span>
          <span class="sim-profile-slot-empty">\u7A7A\u4F4D</span>
          <button type="button" class="account-secondary-button" data-mgr-create="${r}">\u65B0\u5EFA</button>
        </div>`);continue}const a=Object.keys(s.members||{}).length,c=s.id===h();e.push(`
      <div class="sim-profile-slot${c?" is-active":""}" data-mgr-profile-id="${o(s.id)}">
        <span class="sim-profile-slot-index">#${r+1}</span>
        <span class="sim-profile-slot-name">${o(s.name)}${c?"<em>\u5F53\u524D</em>":""}</span>
        <span class="sim-profile-slot-meta">\u7B49\u7EA7 ${o(s.level)} \xB7 ${a} \u540D\u89D2\u8272</span>
        <span class="sim-profile-slot-actions">
          <button type="button" class="account-secondary-button" data-mgr-edit="${o(s.id)}">\u7F16\u8F91</button>
          <button type="button" class="account-secondary-button" data-mgr-use="${o(s.id)}">\u8BBE\u4E3A\u5F53\u524D</button>
          <button type="button" class="account-secondary-button" data-mgr-delete="${o(s.id)}">\u5220\u9664</button>
        </span>
      </div>`)}return`<div class="sim-profile-list">${e.join("")}</div>`}function G(t){const e=t.length;return`
    <section class="help-modal sim-profile-manager" role="dialog" aria-modal="true" aria-label="\u7528\u6237\u8D44\u6599">
      <div class="help-modal-head">
        <div><span class="help-modal-kicker">Profiles</span><strong>\u7528\u6237\u8D44\u6599</strong></div>
        <button class="help-modal-close" type="button" aria-label="\u5173\u95ED">X</button>
      </div>
      <div class="sim-profile-manager-body">
        <p class="sim-profile-hint">\u4FDD\u5B58\u5E38\u7528\u73A9\u5BB6\u7684\u5B8C\u6574\u914D\u88C5\u8D44\u6599\uFF08\u7B49\u7EA7\u3001\u5FAA\u73AF\u5BA4\u3001\u9010\u89D2\u8272\u88C5\u5907/\u7A81\u7834/\u6536\u85CF\u54C1/\u9B54\u65B9/\u6280\u80FD\uFF09\uFF0C\u6A21\u62DF\u65F6\u53EF\u76F4\u63A5\u8C03\u7528\u3002\u6700\u591A ${b} \u4EFD\uFF0C\u5DF2\u7528 ${e}/${b}\u3002</p>
        ${H(t)}
      </div>
      <div class="sim-profile-actions">
        <span class="sim-profile-status" data-mgr-status></span>
        <button type="button" class="account-primary-button" data-mgr-create-first ${e>=b?"disabled":""}>\u65B0\u5EFA\u7528\u6237\u8D44\u6599</button>
      </div>
    </section>`}function R(t,e){const r=o(String(t.id)),s=o(I(t)),a=e.collectionRarity,c=a==="SSR"?1:0,l=a==="SSR"?3:15;return`
    <details class="sim-member" data-mgr-member-id="${r}">
      <summary>
        <span class="sim-member-name">${s}</span>
        <span class="sim-member-brief" data-mgr-member-brief>${e.breakthrough}\u2605 \xB7 ${e.collectionRarity}${e.collectionLevel}</span>
      </summary>
      <div class="sim-member-grid">
        <label><span>\u7A81\u7834\u661F\u7EA7</span>${p("breakthrough",e.breakthrough,0,3)}</label>
        <label><span>\u6838\u5FC3\u589E\u5F3A</span>${p("core",e.core,0,7)}</label>
        <label><span>\u6536\u85CF\u54C1</span>
          <select data-mgr-member="collectionRarity">${U.map(n=>`<option value="${n}" ${n===a?"selected":""}>${n}${n==="SSR"?"\uFF08\u73CD\u85CF 1-3\uFF09":"\uFF080-15\uFF09"}</option>`).join("")}</select>
        </label>
        <label><span>\u6536\u85CF\u54C1\u7B49\u7EA7</span>${p("collectionLevel",e.collectionLevel,c,l)}</label>
        <label><span>\u9B54\u65B9</span>
          <select data-mgr-member="cubeType">${_.map(([n,m])=>`<option value="${o(n)}" ${n===e.cubeType?"selected":""}>${m}</option>`).join("")}</select>
        </label>
        <label><span>\u9B54\u65B9\u7B49\u7EA7</span>${p("cubeLevel",e.cubeLevel,0,15)}</label>
        <label><span>\u6280\u80FD 1</span>${p("skill1",e.skills.skill1,1,10)}</label>
        <label><span>\u6280\u80FD 2</span>${p("skill2",e.skills.skill2,1,10)}</label>
        <label><span>\u7206\u88C2\u6280\u80FD</span>${p("burst",e.skills.burst,1,10)}</label>
        ${E.map(n=>`<label><span>\u88C5\u5907\xB7${O[n]}</span>${p(`equip_${n}`,e.equips[n],0,5)}</label>`).join("")}
      </div>
    </details>`}function j(t){const e=t.members||{},s=Object.keys(e).map(a=>{const c=A(Number(a))||{id:Number(a),name:`#${a}`},l=k(t,a);return R(c,l)}).join("");return`
    <section class="help-modal sim-profile-manager" role="dialog" aria-modal="true" aria-label="\u7F16\u8F91\u7528\u6237\u8D44\u6599">
      <div class="help-modal-head">
        <div><span class="help-modal-kicker">Edit</span><strong>\u7F16\u8F91\u7528\u6237\u8D44\u6599</strong></div>
        <button class="help-modal-close" type="button" aria-label="\u5173\u95ED">X</button>
      </div>
      <div class="sim-profile-manager-body" data-mgr-edit-body data-mgr-edit-id="${o(t.id||"")}">
        <div class="sim-team-fields">
          <label><span>\u8D44\u6599\u540D</span><input type="text" data-mgr-team="name" value="${o(t.name||"")}" maxlength="40" placeholder="\u4F8B\u5982\uFF1A\u73A9\u5BB6A" /></label>
          <label><span>\u7B49\u7EA7\uFF08\u5168\u961F\u5171\u4EAB\uFF09</span><input type="number" data-mgr-team="level" value="${o(t.level)}" min="1" max="1400" step="1" /></label>
          <label><span>\u5FAA\u73AF\u5BA4\xB7\u901A\u7528</span><input type="number" data-mgr-team="researchGeneral" value="${o(t.research.general)}" min="0" max="999" step="1" /></label>
          <label><span>\u5FAA\u73AF\u5BA4\xB7\u804C\u4E1A</span><input type="number" data-mgr-team="researchClass" value="${o(t.research.class)}" min="0" max="999" step="1" /></label>
          <label><span>\u5FAA\u73AF\u5BA4\xB7\u4F01\u4E1A</span><input type="number" data-mgr-team="researchCompany" value="${o(t.research.company)}" min="0" max="999" step="1" /></label>
        </div>
        <div class="sim-mgr-addchar">
          <label><span>\u6DFB\u52A0\u89D2\u8272</span>
            <select data-mgr-addchar-select>
              <option value="">\u9009\u62E9\u89D2\u8272\u2026</option>
              ${x().map(a=>`<option value="${o(String(a.id))}">${o(I(a))}</option>`).join("")}
            </select>
          </label>
          <button type="button" class="account-secondary-button" data-mgr-addchar>\u6DFB\u52A0</button>
        </div>
        <div class="sim-members" data-mgr-edit-members>${s||'<p class="sim-empty">\u5C1A\u672A\u6DFB\u52A0\u89D2\u8272</p>'}</div>
      </div>
      <div class="sim-profile-actions">
        <span class="sim-profile-status" data-mgr-status></span>
        <button type="button" class="account-secondary-button" data-mgr-back>\u8FD4\u56DE\u5217\u8868</button>
        <button type="button" class="account-primary-button" data-mgr-save>\u4FDD\u5B58</button>
      </div>
    </section>`}function u(t,e){const r=Number(t?.value);return Number.isFinite(r)?Math.floor(r):e}function B(t){const e=a=>t.querySelector(`[data-mgr-team="${a}"]`),r={name:String(e("name")?.value||"").trim(),level:u(e("level"),400),researchGeneral:u(e("researchGeneral"),0),researchClass:u(e("researchClass"),0),researchCompany:u(e("researchCompany"),0)},s={};for(const a of t.querySelectorAll("[data-mgr-member-id]")){const c=a.getAttribute("data-mgr-member-id"),l=i=>a.querySelector(`[data-mgr-member="${i}"]`),n={};for(const i of E)n[i]=u(l(`equip_${i}`),5);const m=String(l("collectionRarity")?.value||"R").toUpperCase();s[c]={breakthrough:u(l("breakthrough"),0),core:u(l("core"),0),collectionRarity:["R","SR","SSR"].includes(m)?m:"R",collectionLevel:u(l("collectionLevel"),0),cubeType:String(l("cubeType")?.value||"").trim().toUpperCase(),cubeLevel:u(l("cubeLevel"),0),skills:{skill1:u(l("skill1"),10),skill2:u(l("skill2"),10),burst:u(l("burst"),10)},equips:n}}return{team:r,members:s}}function N(t,e,r){t.innerHTML=e;const s=()=>t.remove();t.querySelector(".help-modal-close")?.addEventListener("click",s),t.addEventListener("click",a=>{a.target===t&&s()}),r(s)}function C(t){return(e,r)=>{const s=t.querySelector("[data-mgr-status]");s&&(s.textContent=e||"",s.dataset.kind=r||"")}}function w(t){t.addEventListener("change",e=>{const r=e.target.closest('[data-mgr-member="collectionRarity"]');if(!r)return;const a=r.closest("[data-mgr-member-id]")?.querySelector('[data-mgr-member="collectionLevel"]');if(!a)return;const c=r.value==="SSR";a.min=c?"1":"0",a.max=c?"3":"15";const l=Number(a.value)||0;a.value=String(Math.max(c?1:0,Math.min(c?3:15,l)))})}export async function openSimProfileManager(){const t=document.querySelector(".sim-profile-manager-backdrop");t&&t.remove();const e=document.createElement("div");e.className="help-modal-backdrop sim-profile-modal-backdrop sim-profile-manager-backdrop",document.body.appendChild(e);const r=()=>{const a=v();N(e,G(a),c=>{const l=C(e);e.querySelectorAll("[data-mgr-create]").forEach(n=>n.addEventListener("click",()=>{s($(`\u73A9\u5BB6${a.length+1}`))})),e.querySelector("[data-mgr-create-first]")?.addEventListener("click",()=>{if(v().length>=b){l(`\u5DF2\u8FBE\u4E0A\u9650 ${b} \u4EFD`,"error");return}s($(`\u73A9\u5BB6${a.length+1}`))}),e.querySelectorAll("[data-mgr-edit]").forEach(n=>n.addEventListener("click",()=>{const m=n.getAttribute("data-mgr-edit"),i=v().find(d=>d.id===m);i&&s(i)})),e.querySelectorAll("[data-mgr-use]").forEach(n=>n.addEventListener("click",()=>{S(n.getAttribute("data-mgr-use")),r()})),e.querySelectorAll("[data-mgr-delete]").forEach(n=>n.addEventListener("click",()=>{const m=n.getAttribute("data-mgr-delete"),i=v().find(d=>d.id===m);i&&confirm(`\u786E\u8BA4\u5220\u9664\u7528\u6237\u8D44\u6599\u300C${i.name}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002`)&&(M(m),h()===m&&S(""),r())}))})},s=a=>{N(e,j(a),c=>{const l=C(e),n=e.querySelector("[data-mgr-edit-body]");w(n);const m=()=>{const i=e.querySelector("[data-mgr-addchar-select]"),d=String(i?.value||"").trim();if(!d)return;if(n.querySelector(`[data-mgr-member-id="${d}"]`)){l("\u8BE5\u89D2\u8272\u5DF2\u5B58\u5728","error");return}const f=A(Number(d))||{id:Number(d),name:`#${d}`},q=k(null,d),y=n.querySelector("[data-mgr-edit-members]");y.querySelector(".sim-empty")&&(y.innerHTML=""),y.insertAdjacentHTML("beforeend",R(f,q)),i.value=""};e.querySelector("[data-mgr-addchar]")?.addEventListener("click",m),e.querySelector("[data-mgr-save]")?.addEventListener("click",()=>{const{team:i,members:d}=B(n);if(!i.name){l("\u8BF7\u586B\u5199\u8D44\u6599\u540D","error");return}if(!T({id:a.id||"",name:i.name,level:i.level,research:{general:i.researchGeneral,class:i.researchClass,company:i.researchCompany},members:d})){l(`\u4FDD\u5B58\u5931\u8D25\uFF08\u53EF\u80FD\u5DF2\u8FBE\u4E0A\u9650 ${b} \u4EFD\uFF09`,"error");return}r()}),e.querySelector("[data-mgr-back]")?.addEventListener("click",r)})};r()}export{P as setSimProfileManagerApi};
