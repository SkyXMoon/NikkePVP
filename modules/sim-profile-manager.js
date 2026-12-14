import{listSimProfiles as y,upsertSimProfile as R,deleteSimProfile as T,ensurePrimarySimProfile as _,getActiveSimProfileId as P,setActiveSimProfileId as K,createEmptySimProfile as q,SIM_PROFILE_MAX_COUNT as p,SIM_PROFILE_RESEARCH_CLASS_KEYS as S,SIM_PROFILE_RESEARCH_COMPANY_KEYS as k}from"./sim-profile-store.js?v=V1.80.1281";let v={};function U(t={}){v=t||{},typeof v.render=="function"&&v.render()}function O(t){const e=v[t];if(typeof e!="function")throw new Error(`Missing sim profile manager API: ${t}`);return e}function c(...t){return O("escapeHtml")(...t)}function B(...t){return O("localize")(...t)}const b=[{key:"cn",label:"\u56FD\u670D"},{key:"global",label:"\u56FD\u9645\u670D"}];function H(t){const e=t.regions||{};return b.filter(a=>{const n=e[a.key];return n&&(Object.keys(n.members||{}).length||Number(n.level)>400)}).map(a=>a.label).join(" / ")}function w(t){const e=[];for(let s=0;s<p;s+=1){const a=t[s],n=s+1;if(!a){e.push(`
        <div class="sim-profile-slot is-empty">
          <span class="sim-profile-slot-index">#${n}</span>
          <span class="sim-profile-slot-empty">\u7A7A\u4F4D</span>
          <button type="button" class="account-secondary-button" data-mgr-create="${s}">\u65B0\u5EFA</button>
        </div>`);continue}const o=Object.keys(a.members||{}).length,i=a.id===P(),r=!!a.primary,d=r?"\u8D44\u6599 0":"",l=H(a);e.push(`
      <div class="sim-profile-slot${i?" is-active":""}${r?" is-self":""}" data-mgr-profile-id="${c(a.id)}">
        <span class="sim-profile-slot-index">#${n}</span>
        <span class="sim-profile-slot-name">${c(a.name)}${i?"<em>\u5F53\u524D</em>":""}${d?`<em>${c(d)}</em>`:""}</span>
        <span class="sim-profile-slot-meta">\u7B49\u7EA7 ${c(a.level)} \xB7 ${o} \u540D\u89D2\u8272${l?` \xB7 ${c(l)}`:""}</span>
        <span class="sim-profile-slot-actions">
          <button type="button" class="account-secondary-button" data-mgr-edit="${c(a.id)}">\u7F16\u8F91</button>
          ${r?"":`<button type="button" class="account-secondary-button" data-mgr-delete="${c(a.id)}">\u5220\u9664</button>`}
        </span>
      </div>`)}return`<div class="sim-profile-list">${e.join("")}</div>`}function F(t){const e=t.length;return`
    <section class="help-modal sim-profile-manager" role="dialog" aria-modal="true" aria-label="\u7528\u6237\u8D44\u6599">
      <div class="help-modal-head">
        <div><span class="help-modal-kicker">Profiles</span><strong>\u7528\u6237\u8D44\u6599</strong></div>
        <button class="help-modal-close" type="button" aria-label="\u5173\u95ED">X</button>
      </div>
      <div class="sim-profile-manager-body">
        <p class="sim-profile-hint">\u4FDD\u5B58\u5E38\u7528\u73A9\u5BB6\u7684\u5B8C\u6574\u914D\u88C5\u8D44\u6599\uFF08\u7B49\u7EA7\u3001\u5FAA\u73AF\u5BA4\u3001\u9010\u89D2\u8272\u88C5\u5907/\u7A81\u7834/\u6536\u85CF\u54C1/\u9B54\u65B9/\u6280\u80FD\uFF09\u3002\u6BCF\u4EFD\u8D44\u6599\u5185\u53EF\u5207\u6362\u300C\u56FD\u670D / \u56FD\u9645\u670D\u300D\u5206\u522B\u586B\u5199\uFF0C\u4E92\u4E0D\u5E72\u6270\u3002\u6700\u591A ${p} \u4EFD\uFF0C\u5DF2\u7528 ${e}/${p}\u3002</p>
        ${w(t)}
      </div>
      <div class="sim-profile-actions">
        <span class="sim-profile-status" data-mgr-status></span>
        <button type="button" class="account-primary-button" data-mgr-create-first ${e>=p?"disabled":""}>\u65B0\u5EFA\u7528\u6237\u8D44\u6599</button>
      </div>
    </section>`}function C(t){const e=Number(t)||0;return e<400?1:180+Math.floor((e-400)/20)*10}function G(){const t={};for(const s of S)t[s]=0;const e={};for(const s of k)e[s]=0;return{level:400,research:{class:t,company:e},cubeLevels:{},members:{},arcaApiKey:"",taptapUid:""}}function E(t,e){const s=t&&t[e],a=G();return s?{level:Number(s.level)||400,research:{class:{...a.research.class,...s.research?.class||{}},company:{...a.research.company,...s.research?.company||{}}},cubeLevels:{...s.cubeLevels||{}},members:{...s.members||{}},arcaApiKey:String(s.arcaApiKey||""),taptapUid:String(s.taptapUid||"")}:a}function X(t){return`<div class="sim-profile-region-tabs">${b.map(e=>`<button type="button" class="sim-profile-region-tab${e.key===t?" is-active":""}" data-mgr-region="${e.key}">${e.label}</button>`).join("")}</div>`}function Y(t,e,s){const a=E(e,s),n=C(a.level),o=t.primary===!0;return`
    <section class="help-modal sim-profile-manager" role="dialog" aria-modal="true" aria-label="\u7F16\u8F91\u7528\u6237\u8D44\u6599">
      <div class="help-modal-head">
        <div><span class="help-modal-kicker">Edit</span><strong>\u7F16\u8F91\u7528\u6237\u8D44\u6599</strong></div>
        <button class="help-modal-close" type="button" aria-label="\u5173\u95ED">X</button>
      </div>
      <div class="sim-profile-manager-body" data-mgr-edit-body data-mgr-edit-id="${c(t.id||"")}">
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u57FA\u7840</div>
          <div class="sim-team-fields">
            <label><span>\u8D44\u6599\u540D</span><input type="text" data-mgr-team="name" value="${c(t.name||"")}" maxlength="40" placeholder="\u4F8B\u5982\uFF1A\u73A9\u5BB6A"${o?" readonly":""} /></label>
          </div>
          ${o?'<p class="sim-profile-hint">\u300C\u81EA\u5DF1\u300D\u5C31\u662F\u8D44\u6599 0\uFF0C\u7528\u4F60\u5728\u300C\u7B2C\u4E09\u65B9\u6388\u6743\u300D\u91CC\u586B\u7684\u963F\u5361 / TapTap \u6570\u636E\uFF0C\u540D\u5B57\u56FA\u5B9A\u4E0D\u53EF\u6539\uFF0C\u8FD9\u91CC\u53EA\u8C03\u7B49\u7EA7\u548C\u5FAA\u73AF\u5BA4\u3002</p>':""}
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u533A\u670D<span class="sim-profile-section-note">\u540C\u4E00\u4EFD\u8D44\u6599\u5185\uFF0C\u56FD\u670D/\u56FD\u9645\u670D\u5404\u5B58\u4E00\u5957\u6570\u636E</span></div>
          ${X(s)}
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u7B49\u7EA7 <span class="sim-profile-section-note">\uFF08${b.find(i=>i.key===s)?.label}\xB7\u5168\u961F\u5171\u4EAB\uFF09</span></div>
          <div class="sim-team-fields">
            <label><span>\u7B49\u7EA7</span><input type="number" data-mgr-team="level" value="${c(a.level)}" min="1" max="1400" step="1" /></label>
            <label><span>\u901A\u7528\u7814\u7A76\uFF08\u7531\u7B49\u7EA7\u6362\u7B97\uFF09</span><input type="number" data-mgr-team="researchGeneral" value="${n}" readonly /></label>
          </div>
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u5FAA\u73AF\u5BA4 \xB7 \u804C\u4E1A</div>
          <div class="sim-team-fields sim-team-fields-3">
            ${S.map(i=>`<label><span>${i}</span><input type="number" data-mgr-team="researchClass:${i}" value="${c(a.research.class[i])}" min="0" max="999" step="1" /></label>`).join("")}
          </div>
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u5FAA\u73AF\u5BA4 \xB7 \u4F01\u4E1A</div>
          <div class="sim-team-fields sim-team-fields-3">
            ${k.map(i=>`<label><span>${i}</span><input type="number" data-mgr-team="researchCompany:${i}" value="${c(a.research.company[i])}" min="0" max="999" step="1" /></label>`).join("")}
          </div>
        </div>
        ${o?"":`<div class="sim-profile-section">
          <div class="sim-profile-section-head">\u7B2C\u4E09\u65B9\u8D26\u53F7\uFF08${b.find(i=>i.key===s)?.label}\uFF09<span class="sim-profile-section-note">\u586B\u4E86\u5C31\u4F1A\u628A\u8FD9\u53F7\u7684\u6570\u636E\u540C\u6B65\u8FDB\u672C\u8D44\u6599\u7684\u8BE5\u533A\u670D</span></div>
          <div class="sim-team-fields">
            <label><span>\u963F\u5361 API Key</span><input type="text" data-mgr-team="arcaApiKey" value="${c(a.arcaApiKey||"")}" maxlength="512" placeholder="\u7C98\u8D34\u963F\u5361 Key\uFF08\u53EF\u7A7A\uFF09" autocomplete="off" spellcheck="false" /></label>
            <label><span>TapTap UID</span><input type="text" data-mgr-team="taptapUid" value="${c(a.taptapUid||"")}" maxlength="64" placeholder="TapTap \u7528\u6237 UID\uFF08\u53EF\u7A7A\uFF09" inputmode="numeric" autocomplete="off" spellcheck="false" /></label>
          </div>
        </div>`}
        <p class="sim-profile-hint">\u89D2\u8272\u7684\u88C5\u5907/\u7A81\u7834/\u6536\u85CF\u54C1/\u9B54\u65B9/\u6280\u80FD\u5728\u961F\u4F0D\u91CC\u53F3\u952E\u89D2\u8272\u6539\u3002\u5207\u6362\u4E0A\u65B9\u300C\u56FD\u670D/\u56FD\u9645\u670D\u300D\u53EF\u5206\u522B\u586B\u5199\u4E24\u4E2A\u533A\u670D\u7684\u6570\u636E\uFF0C\u4FDD\u5B58\u540E\u4E00\u5E76\u5B58\u8FDB\u8FD9\u4EFD\u8D44\u6599\u3002</p>
      </div>
      <div class="sim-profile-actions">
        <span class="sim-profile-status" data-mgr-status></span>
        <button type="button" class="account-secondary-button" data-mgr-back>\u8FD4\u56DE\u5217\u8868</button>
        <button type="button" class="account-primary-button" data-mgr-save>\u4FDD\u5B58</button>
      </div>
    </section>`}function A(t,e){const s=Number(t?.value);return Number.isFinite(s)?Math.floor(s):e}function j(t,e,s){const a=l=>t.querySelector(`[data-mgr-team="${l}"]`),n=E(e,s);n.level=A(a("level"),400);const o={};for(const l of S)o[l]=A(a(`researchClass:${l}`),0);const i={};for(const l of k)i[l]=A(a(`researchCompany:${l}`),0);n.research={class:o,company:i};const r=a("arcaApiKey");r&&(n.arcaApiKey=String(r.value||"").trim());const d=a("taptapUid");return d&&(n.taptapUid=String(d.value||"").trim()),e[s]=n,n}function M(t,e,s){t.innerHTML=e;const a=()=>t.remove();t.querySelector(".help-modal-close")?.addEventListener("click",a),t.addEventListener("click",n=>{n.target===t&&a()}),s(a)}function N(t){return(e,s)=>{const a=t.querySelector("[data-mgr-status]");a&&(a.textContent=e||"",a.dataset.kind=s||"")}}export async function openSimProfileManager(){const t=document.querySelector(".sim-profile-manager-backdrop");t&&t.remove();const e=document.createElement("div");e.className="help-modal-backdrop sim-profile-modal-backdrop sim-profile-manager-backdrop",document.body.appendChild(e);const s=()=>{try{_("cn")}catch{}const n=y();M(e,F(n),o=>{const i=N(e);e.querySelectorAll("[data-mgr-create]").forEach(r=>r.addEventListener("click",()=>{a(q(`\u73A9\u5BB6${n.length+1}`))})),e.querySelector("[data-mgr-create-first]")?.addEventListener("click",()=>{if(y().length>=p){i(`\u5DF2\u8FBE\u4E0A\u9650 ${p} \u4EFD`,"error");return}a(q(`\u73A9\u5BB6${n.length+1}`))}),e.querySelectorAll("[data-mgr-edit]").forEach(r=>r.addEventListener("click",()=>{const d=r.getAttribute("data-mgr-edit"),l=y().find(u=>u.id===d);l&&a(l)})),e.querySelectorAll("[data-mgr-delete]").forEach(r=>r.addEventListener("click",()=>{const d=r.getAttribute("data-mgr-delete"),l=y().find(u=>u.id===d);l&&confirm(`\u786E\u8BA4\u5220\u9664\u7528\u6237\u8D44\u6599\u300C${l.name}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002`)&&(T(d),P()===d&&K(""),s())}))})},a=n=>{const o={};for(const g of b)o[g.key]=E(n.regions,g.key);let i=String(n.name||""),r="cn";const d=!n.regions?.cn||!Object.keys(n.regions.cn.members||{}).length,l=n.regions?.global&&Object.keys(n.regions.global.members||{}).length;d&&l&&(r="global");const u=()=>{M(e,Y({...n,name:i},o,r),g=>{const L=N(e),m=e.querySelector("[data-mgr-edit-body]"),h=m.querySelector('[data-mgr-team="level"]'),x=m.querySelector('[data-mgr-team="researchGeneral"]'),I=()=>{h&&x&&(x.value=String(C(h.value)))};h?.addEventListener("input",I),I(),m.querySelectorAll("[data-mgr-region]").forEach(f=>f.addEventListener("click",()=>{const $=f.getAttribute("data-mgr-region");$!==r&&(j(m,o,r),i=String(m.querySelector('[data-mgr-team="name"]')?.value||"").trim(),r=$,u())})),e.querySelector("[data-mgr-save]")?.addEventListener("click",()=>{j(m,o,r);const f=n.primary===!0?n.name||"\u81EA\u5DF1":String(m.querySelector('[data-mgr-team="name"]')?.value||"").trim();if(!f){L("\u8BF7\u586B\u5199\u8D44\u6599\u540D","error");return}if(!R({id:n.id||"",name:f,regions:o,primary:n.primary===!0})){L(`\u4FDD\u5B58\u5931\u8D25\uFF08\u53EF\u80FD\u5DF2\u8FBE\u4E0A\u9650 ${p} \u4EFD\uFF09`,"error");return}v.render?.(),s()}),e.querySelector("[data-mgr-back]")?.addEventListener("click",s)})};u()};s()}export{U as setSimProfileManagerApi};
