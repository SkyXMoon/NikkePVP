import{listSimProfiles as b,upsertSimProfile as M,deleteSimProfile as R,getActiveSimProfileId as k,setActiveSimProfileId as C,createEmptySimProfile as P,SIM_PROFILE_MAX_COUNT as m,SIM_PROFILE_RESEARCH_CLASS_KEYS as y,SIM_PROFILE_RESEARCH_COMPANY_KEYS as h}from"./sim-profile-store.js?v=V1.80.1267";let f={};function O(e={}){f=e||{},typeof f.render=="function"&&f.render()}function g(e){const t=f[e];if(typeof t!="function")throw new Error(`Missing sim profile manager API: ${e}`);return t}function i(...e){return g("escapeHtml")(...e)}function v(...e){return g("localize")(...e)}const x="__self__";function A(){try{const a=g("getSelfProfileData")();if(a&&a.research)return a}catch{}const e={};for(const a of y)e[a]=1;const t={};for(const a of h)t[a]=1;return{level:400,research:{class:e,company:t}}}function H(){const e=A();return`
    <div class="sim-profile-slot is-self" data-mgr-profile-id="${x}">
      <span class="sim-profile-slot-index">#1</span>
      <span class="sim-profile-slot-name">${i(v("\u81EA\u5DF1","Self"))}<em>${i(v("\u9ED8\u8BA4 \xB7 \u4E0D\u53EF\u5220\u9664","Default"))}</em></span>
      <span class="sim-profile-slot-meta">${i(v(`\u7B49\u7EA7 ${e.level} \xB7 \u7F51\u7AD9\u5168\u5C40\u6570\u636E`,`Level ${e.level} \xB7 site data`))}</span>
      <span class="sim-profile-slot-actions">
        <button type="button" class="account-secondary-button" data-mgr-edit-self>${i(v("\u7F16\u8F91","Edit"))}</button>
      </span>
    </div>`}function j(e){const t=[H()];for(let a=0;a<m;a+=1){const r=e[a],s=a+2;if(!r){t.push(`
        <div class="sim-profile-slot is-empty">
          <span class="sim-profile-slot-index">#${s}</span>
          <span class="sim-profile-slot-empty">\u7A7A\u4F4D</span>
          <button type="button" class="account-secondary-button" data-mgr-create="${a}">\u65B0\u5EFA</button>
        </div>`);continue}const l=Object.keys(r.members||{}).length,d=r.id===k();t.push(`
      <div class="sim-profile-slot${d?" is-active":""}" data-mgr-profile-id="${i(r.id)}">
        <span class="sim-profile-slot-index">#${s}</span>
        <span class="sim-profile-slot-name">${i(r.name)}${d?"<em>\u5F53\u524D</em>":""}</span>
        <span class="sim-profile-slot-meta">\u7B49\u7EA7 ${i(r.level)} \xB7 ${l} \u540D\u89D2\u8272</span>
        <span class="sim-profile-slot-actions">
          <button type="button" class="account-secondary-button" data-mgr-edit="${i(r.id)}">\u7F16\u8F91</button>
          <button type="button" class="account-secondary-button" data-mgr-delete="${i(r.id)}">\u5220\u9664</button>
        </span>
      </div>`)}return`<div class="sim-profile-list">${t.join("")}</div>`}function N(e){const t=e.length;return`
    <section class="help-modal sim-profile-manager" role="dialog" aria-modal="true" aria-label="\u7528\u6237\u8D44\u6599">
      <div class="help-modal-head">
        <div><span class="help-modal-kicker">Profiles</span><strong>\u7528\u6237\u8D44\u6599</strong></div>
        <button class="help-modal-close" type="button" aria-label="\u5173\u95ED">X</button>
      </div>
      <div class="sim-profile-manager-body">
        <p class="sim-profile-hint">\u4FDD\u5B58\u5E38\u7528\u73A9\u5BB6\u7684\u5B8C\u6574\u914D\u88C5\u8D44\u6599\uFF08\u7B49\u7EA7\u3001\u5FAA\u73AF\u5BA4\u3001\u9010\u89D2\u8272\u88C5\u5907/\u7A81\u7834/\u6536\u85CF\u54C1/\u9B54\u65B9/\u6280\u80FD\uFF09\uFF0C\u6A21\u62DF\u65F6\u53EF\u76F4\u63A5\u8C03\u7528\u3002\u6700\u591A ${m} \u4EFD\uFF0C\u5DF2\u7528 ${t}/${m}\u3002</p>
        ${j(e)}
      </div>
      <div class="sim-profile-actions">
        <span class="sim-profile-status" data-mgr-status></span>
        <button type="button" class="account-primary-button" data-mgr-create-first ${t>=m?"disabled":""}>\u65B0\u5EFA\u7528\u6237\u8D44\u6599</button>
      </div>
    </section>`}function _(e){const t=Number(e)||0;return t<400?1:180+Math.floor((t-400)/20)*10}function F(e,t={}){const a=!!t.isSelf,r=_(e.level);return`
    <section class="help-modal sim-profile-manager" role="dialog" aria-modal="true" aria-label="${a?"\u7F16\u8F91\u81EA\u5DF1":"\u7F16\u8F91\u7528\u6237\u8D44\u6599"}">
      <div class="help-modal-head">
        <div><span class="help-modal-kicker">${a?"Self":"Edit"}</span><strong>${a?"\u81EA\u5DF1\uFF08\u7F51\u7AD9\u5168\u5C40\u6570\u636E\uFF09":"\u7F16\u8F91\u7528\u6237\u8D44\u6599"}</strong></div>
        <button class="help-modal-close" type="button" aria-label="\u5173\u95ED">X</button>
      </div>
      <div class="sim-profile-manager-body" data-mgr-edit-body data-mgr-edit-id="${i(e.id||"")}"${a?" data-mgr-edit-self":""}>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u57FA\u7840</div>
          <div class="sim-team-fields">
            ${a?`<label><span>\u8D44\u6599</span><input type="text" value="${i(v("\u81EA\u5DF1","Self"))}" readonly /></label>`:`<label><span>\u8D44\u6599\u540D</span><input type="text" data-mgr-team="name" value="${i(e.name||"")}" maxlength="40" placeholder="\u4F8B\u5982\uFF1A\u73A9\u5BB6A" /></label>`}
            <label><span>\u7B49\u7EA7\uFF08\u5168\u961F\u5171\u4EAB\uFF09</span><input type="number" data-mgr-team="level" value="${i(e.level)}" min="1" max="1400" step="1" /></label>
          </div>
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u5FAA\u73AF\u5BA4 \xB7 \u901A\u7528<span class="sim-profile-section-note">\u7531\u7B49\u7EA7\u6362\u7B97</span></div>
          <div class="sim-team-fields">
            <label><span>\u901A\u7528</span><input type="number" data-mgr-team="researchGeneral" value="${r}" readonly /></label>
          </div>
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u5FAA\u73AF\u5BA4 \xB7 \u804C\u4E1A</div>
          <div class="sim-team-fields sim-team-fields-3">
            ${y.map(s=>`<label><span>${s}</span><input type="number" data-mgr-team="researchClass:${s}" value="${i(e.research.class[s])}" min="0" max="999" step="1" /></label>`).join("")}
          </div>
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u5FAA\u73AF\u5BA4 \xB7 \u4F01\u4E1A</div>
          <div class="sim-team-fields sim-team-fields-3">
            ${h.map(s=>`<label><span>${s}</span><input type="number" data-mgr-team="researchCompany:${s}" value="${i(e.research.company[s])}" min="0" max="999" step="1" /></label>`).join("")}
          </div>
        </div>
        <p class="sim-profile-hint">${a?"\u8FD9\u91CC\u4FEE\u6539\u7684\u5C31\u662F\u7F51\u7AD9\u81EA\u5DF1\u7684\u5168\u5C40\u6570\u636E\uFF08\u8D26\u53F7\u9ED8\u8BA4\u90A3\u5957\uFF09\uFF0C\u4F1A\u7ACB\u523B\u5F71\u54CD\u4E3B\u754C\u9762\u4E0E\u6A21\u62DF\u3002\u89D2\u8272\u88C5\u5907/\u7A81\u7834/\u6536\u85CF\u54C1\u7B49\u8BF7\u5230\u961F\u4F0D\u91CC\u53F3\u952E\u89D2\u8272\u4FEE\u6539\u3002":"\u53EA\u586B\u7B49\u7EA7\u4E0E\u5FAA\u73AF\u5BA4\u5373\u53EF\u3002\u89D2\u8272\u88C5\u5907/\u7A81\u7834/\u6536\u85CF\u54C1/\u9B54\u65B9/\u6280\u80FD\u7528\u5230\u65F6\u5728\u961F\u4F0D\u91CC\u53F3\u952E\u89D2\u8272\u6539\uFF0C\u672A\u586B\u7684\u9879\u56DE\u9000\u5230\u300C\u81EA\u5DF1\u300D\u7684\u5168\u5C40\u6570\u636E\u3002"}</p>
      </div>
      <div class="sim-profile-actions">
        <span class="sim-profile-status" data-mgr-status></span>
        <button type="button" class="account-secondary-button" data-mgr-back>\u8FD4\u56DE\u5217\u8868</button>
        <button type="button" class="account-primary-button" data-mgr-save>\u4FDD\u5B58</button>
      </div>
    </section>`}function $(e,t){const a=Number(e?.value);return Number.isFinite(a)?Math.floor(a):t}function w(e){const t=s=>e.querySelector(`[data-mgr-team="${s}"]`),a={};for(const s of y)a[s]=$(t(`researchClass:${s}`),0);const r={};for(const s of h)r[s]=$(t(`researchCompany:${s}`),0);return{name:String(t("name")?.value||"").trim(),level:$(t("level"),400),research:{class:a,company:r}}}function q(e,t,a){e.innerHTML=t;const r=()=>e.remove();e.querySelector(".help-modal-close")?.addEventListener("click",r),e.addEventListener("click",s=>{s.target===e&&r()}),a(r)}function I(e){return(t,a)=>{const r=e.querySelector("[data-mgr-status]");r&&(r.textContent=t||"",r.dataset.kind=a||"")}}function B(e){e.addEventListener("change",t=>{const a=t.target.closest('[data-mgr-member="collectionRarity"]');if(!a)return;const s=a.closest("[data-mgr-member-id]")?.querySelector('[data-mgr-member="collectionLevel"]');if(!s)return;const l=a.value==="SSR";s.min=l?"1":"0",s.max=l?"3":"15";const d=Number(s.value)||0;s.value=String(Math.max(l?1:0,Math.min(l?3:15,d)))})}export async function openSimProfileManager(){const e=document.querySelector(".sim-profile-manager-backdrop");e&&e.remove();const t=document.createElement("div");t.className="help-modal-backdrop sim-profile-modal-backdrop sim-profile-manager-backdrop",document.body.appendChild(t);const a=()=>{const s=b();q(t,N(s),l=>{const d=I(t);t.querySelectorAll("[data-mgr-create]").forEach(n=>n.addEventListener("click",()=>{r(P(`\u73A9\u5BB6${s.length+1}`))})),t.querySelector("[data-mgr-create-first]")?.addEventListener("click",()=>{if(b().length>=m){d(`\u5DF2\u8FBE\u4E0A\u9650 ${m} \u4EFD`,"error");return}r(P(`\u73A9\u5BB6${s.length+1}`))}),t.querySelectorAll("[data-mgr-edit]").forEach(n=>n.addEventListener("click",()=>{const o=n.getAttribute("data-mgr-edit"),c=b().find(u=>u.id===o);c&&r(c)})),t.querySelector("[data-mgr-edit-self]")?.addEventListener("click",()=>{const n=A();r({id:x,name:v("\u81EA\u5DF1","Self"),level:n.level,research:n.research,members:{}},!0)}),t.querySelectorAll("[data-mgr-delete]").forEach(n=>n.addEventListener("click",()=>{const o=n.getAttribute("data-mgr-delete"),c=b().find(u=>u.id===o);c&&confirm(`\u786E\u8BA4\u5220\u9664\u7528\u6237\u8D44\u6599\u300C${c.name}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002`)&&(R(o),k()===o&&C(""),a())}))})},r=(s,l=!1)=>{q(t,F(s,{isSelf:l}),d=>{const n=I(t),o=t.querySelector("[data-mgr-edit-body]"),c=o.querySelector('[data-mgr-team="level"]'),u=o.querySelector('[data-mgr-team="researchGeneral"]'),S=()=>{c&&u&&(u.value=String(_(c.value)))};c?.addEventListener("input",S),S(),t.querySelector("[data-mgr-save]")?.addEventListener("click",()=>{const p=w(o);if(l){let E=!1;try{E=!!g("saveSelfProfile")({level:p.level,research:p.research})}catch(L){n(String(L?.message||L),"error");return}if(!E){n("\u4FDD\u5B58\u5931\u8D25","error");return}f.render?.(),a();return}if(!p.name){n("\u8BF7\u586B\u5199\u8D44\u6599\u540D","error");return}if(!M({id:s.id||"",name:p.name,level:p.level,research:p.research,members:s.members||{},cubeLevels:s.cubeLevels||{}})){n(`\u4FDD\u5B58\u5931\u8D25\uFF08\u53EF\u80FD\u5DF2\u8FBE\u4E0A\u9650 ${m} \u4EFD\uFF09`,"error");return}f.render?.(),a()}),t.querySelector("[data-mgr-back]")?.addEventListener("click",a)})};a()}export{O as setSimProfileManagerApi};
