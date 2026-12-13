import{listSimProfiles as h,upsertSimProfile as R,deleteSimProfile as _,ensurePrimarySimProfile as K,getActiveSimProfileId as P,setActiveSimProfileId as U,createEmptySimProfile as q,SIM_PROFILE_MAX_COUNT as p,SIM_PROFILE_RESEARCH_CLASS_KEYS as S,SIM_PROFILE_RESEARCH_COMPANY_KEYS as k}from"./sim-profile-store.js?v=V1.80.1271";let v={};function H(t={}){v=t||{},typeof v.render=="function"&&v.render()}function O(t){const e=v[t];if(typeof e!="function")throw new Error(`Missing sim profile manager API: ${t}`);return e}function l(...t){return O("escapeHtml")(...t)}function D(...t){return O("localize")(...t)}const b=[{key:"cn",label:"\u56FD\u670D"},{key:"global",label:"\u56FD\u9645\u670D"}];function T(t){const e=t.regions||{};return b.filter(a=>{const n=e[a.key];return n&&(Object.keys(n.members||{}).length||Number(n.level)>400)}).map(a=>a.label).join(" / ")}function w(t){const e=[];for(let s=0;s<p;s+=1){const a=t[s],n=s+1;if(!a){e.push(`
        <div class="sim-profile-slot is-empty">
          <span class="sim-profile-slot-index">#${n}</span>
          <span class="sim-profile-slot-empty">\u7A7A\u4F4D</span>
          <button type="button" class="account-secondary-button" data-mgr-create="${s}">\u65B0\u5EFA</button>
        </div>`);continue}const r=Object.keys(a.members||{}).length,o=a.id===P(),i=!!a.primary,c=i?"\u8D44\u6599 0":"",d=T(a);e.push(`
      <div class="sim-profile-slot${o?" is-active":""}${i?" is-self":""}" data-mgr-profile-id="${l(a.id)}">
        <span class="sim-profile-slot-index">#${n}</span>
        <span class="sim-profile-slot-name">${l(a.name)}${o?"<em>\u5F53\u524D</em>":""}${c?`<em>${l(c)}</em>`:""}</span>
        <span class="sim-profile-slot-meta">\u7B49\u7EA7 ${l(a.level)} \xB7 ${r} \u540D\u89D2\u8272${d?` \xB7 ${l(d)}`:""}</span>
        <span class="sim-profile-slot-actions">
          <button type="button" class="account-secondary-button" data-mgr-edit="${l(a.id)}">\u7F16\u8F91</button>
          ${i?"":`<button type="button" class="account-secondary-button" data-mgr-delete="${l(a.id)}">\u5220\u9664</button>`}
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
    </section>`}function C(t){const e=Number(t)||0;return e<400?1:180+Math.floor((e-400)/20)*10}function G(){const t={};for(const s of S)t[s]=0;const e={};for(const s of k)e[s]=0;return{level:400,research:{class:t,company:e},cubeLevels:{},members:{},arcaApiKey:"",taptapUid:""}}function E(t,e){const s=t&&t[e],a=G();return s?{level:Number(s.level)||400,research:{class:{...a.research.class,...s.research?.class||{}},company:{...a.research.company,...s.research?.company||{}}},cubeLevels:{...s.cubeLevels||{}},members:{...s.members||{}},arcaApiKey:String(s.arcaApiKey||""),taptapUid:String(s.taptapUid||"")}:a}function X(t){return`<div class="sim-profile-region-tabs">${b.map(e=>`<button type="button" class="sim-profile-region-tab${e.key===t?" is-active":""}" data-mgr-region="${e.key}">${e.label}</button>`).join("")}</div>`}function Y(t,e,s){const a=E(e,s),n=C(a.level);return`
    <section class="help-modal sim-profile-manager" role="dialog" aria-modal="true" aria-label="\u7F16\u8F91\u7528\u6237\u8D44\u6599">
      <div class="help-modal-head">
        <div><span class="help-modal-kicker">Edit</span><strong>\u7F16\u8F91\u7528\u6237\u8D44\u6599</strong></div>
        <button class="help-modal-close" type="button" aria-label="\u5173\u95ED">X</button>
      </div>
      <div class="sim-profile-manager-body" data-mgr-edit-body data-mgr-edit-id="${l(t.id||"")}">
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u57FA\u7840</div>
          <div class="sim-team-fields">
            <label><span>\u8D44\u6599\u540D</span><input type="text" data-mgr-team="name" value="${l(t.name||"")}" maxlength="40" placeholder="\u4F8B\u5982\uFF1A\u73A9\u5BB6A" /></label>
          </div>
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u533A\u670D<span class="sim-profile-section-note">\u540C\u4E00\u4EFD\u8D44\u6599\u5185\uFF0C\u56FD\u670D/\u56FD\u9645\u670D\u5404\u5B58\u4E00\u5957\u6570\u636E</span></div>
          ${X(s)}
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u7B49\u7EA7 <span class="sim-profile-section-note">\uFF08${b.find(r=>r.key===s)?.label}\xB7\u5168\u961F\u5171\u4EAB\uFF09</span></div>
          <div class="sim-team-fields">
            <label><span>\u7B49\u7EA7</span><input type="number" data-mgr-team="level" value="${l(a.level)}" min="1" max="1400" step="1" /></label>
            <label><span>\u901A\u7528\u7814\u7A76\uFF08\u7531\u7B49\u7EA7\u6362\u7B97\uFF09</span><input type="number" data-mgr-team="researchGeneral" value="${n}" readonly /></label>
          </div>
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u5FAA\u73AF\u5BA4 \xB7 \u804C\u4E1A</div>
          <div class="sim-team-fields sim-team-fields-3">
            ${S.map(r=>`<label><span>${r}</span><input type="number" data-mgr-team="researchClass:${r}" value="${l(a.research.class[r])}" min="0" max="999" step="1" /></label>`).join("")}
          </div>
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u5FAA\u73AF\u5BA4 \xB7 \u4F01\u4E1A</div>
          <div class="sim-team-fields sim-team-fields-3">
            ${k.map(r=>`<label><span>${r}</span><input type="number" data-mgr-team="researchCompany:${r}" value="${l(a.research.company[r])}" min="0" max="999" step="1" /></label>`).join("")}
          </div>
        </div>
        <div class="sim-profile-section">
          <div class="sim-profile-section-head">\u7B2C\u4E09\u65B9\u8D26\u53F7\uFF08${b.find(r=>r.key===s)?.label}\uFF09<span class="sim-profile-section-note">\u586B\u4E86\u5C31\u4F1A\u628A\u8FD9\u53F7\u7684\u6570\u636E\u540C\u6B65\u8FDB\u672C\u8D44\u6599\u7684\u8BE5\u533A\u670D</span></div>
          <div class="sim-team-fields">
            <label><span>\u963F\u5361 API Key</span><input type="text" data-mgr-team="arcaApiKey" value="${l(a.arcaApiKey||"")}" maxlength="512" placeholder="\u7C98\u8D34\u963F\u5361 Key\uFF08\u53EF\u7A7A\uFF09" autocomplete="off" spellcheck="false" /></label>
            <label><span>TapTap UID</span><input type="text" data-mgr-team="taptapUid" value="${l(a.taptapUid||"")}" maxlength="64" placeholder="TapTap \u7528\u6237 UID\uFF08\u53EF\u7A7A\uFF09" inputmode="numeric" autocomplete="off" spellcheck="false" /></label>
          </div>
        </div>
        <p class="sim-profile-hint">\u89D2\u8272\u7684\u88C5\u5907/\u7A81\u7834/\u6536\u85CF\u54C1/\u9B54\u65B9/\u6280\u80FD\u5728\u961F\u4F0D\u91CC\u53F3\u952E\u89D2\u8272\u6539\u3002\u5207\u6362\u4E0A\u65B9\u300C\u56FD\u670D/\u56FD\u9645\u670D\u300D\u53EF\u5206\u522B\u586B\u5199\u4E24\u4E2A\u533A\u670D\u7684\u6570\u636E\uFF0C\u4FDD\u5B58\u540E\u4E00\u5E76\u5B58\u8FDB\u8FD9\u4EFD\u8D44\u6599\u3002</p>
      </div>
      <div class="sim-profile-actions">
        <span class="sim-profile-status" data-mgr-status></span>
        <button type="button" class="account-secondary-button" data-mgr-back>\u8FD4\u56DE\u5217\u8868</button>
        <button type="button" class="account-primary-button" data-mgr-save>\u4FDD\u5B58</button>
      </div>
    </section>`}function A(t,e){const s=Number(t?.value);return Number.isFinite(s)?Math.floor(s):e}function j(t,e,s){const a=i=>t.querySelector(`[data-mgr-team="${i}"]`),n=E(e,s);n.level=A(a("level"),400);const r={};for(const i of S)r[i]=A(a(`researchClass:${i}`),0);const o={};for(const i of k)o[i]=A(a(`researchCompany:${i}`),0);return n.research={class:r,company:o},n.arcaApiKey=String(a("arcaApiKey")?.value||"").trim(),n.taptapUid=String(a("taptapUid")?.value||"").trim(),e[s]=n,n}function M(t,e,s){t.innerHTML=e;const a=()=>t.remove();t.querySelector(".help-modal-close")?.addEventListener("click",a),t.addEventListener("click",n=>{n.target===t&&a()}),s(a)}function N(t){return(e,s)=>{const a=t.querySelector("[data-mgr-status]");a&&(a.textContent=e||"",a.dataset.kind=s||"")}}export async function openSimProfileManager(){const t=document.querySelector(".sim-profile-manager-backdrop");t&&t.remove();const e=document.createElement("div");e.className="help-modal-backdrop sim-profile-modal-backdrop sim-profile-manager-backdrop",document.body.appendChild(e);const s=()=>{try{K("cn")}catch{}const n=h();M(e,F(n),r=>{const o=N(e);e.querySelectorAll("[data-mgr-create]").forEach(i=>i.addEventListener("click",()=>{a(q(`\u73A9\u5BB6${n.length+1}`))})),e.querySelector("[data-mgr-create-first]")?.addEventListener("click",()=>{if(h().length>=p){o(`\u5DF2\u8FBE\u4E0A\u9650 ${p} \u4EFD`,"error");return}a(q(`\u73A9\u5BB6${n.length+1}`))}),e.querySelectorAll("[data-mgr-edit]").forEach(i=>i.addEventListener("click",()=>{const c=i.getAttribute("data-mgr-edit"),d=h().find(u=>u.id===c);d&&a(d)})),e.querySelectorAll("[data-mgr-delete]").forEach(i=>i.addEventListener("click",()=>{const c=i.getAttribute("data-mgr-delete"),d=h().find(u=>u.id===c);d&&confirm(`\u786E\u8BA4\u5220\u9664\u7528\u6237\u8D44\u6599\u300C${d.name}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002`)&&(_(c),P()===c&&U(""),s())}))})},a=n=>{const r={};for(const g of b)r[g.key]=E(n.regions,g.key);let o=String(n.name||""),i="cn";const c=!n.regions?.cn||!Object.keys(n.regions.cn.members||{}).length,d=n.regions?.global&&Object.keys(n.regions.global.members||{}).length;c&&d&&(i="global");const u=()=>{M(e,Y({...n,name:o},r,i),g=>{const L=N(e),m=e.querySelector("[data-mgr-edit-body]"),$=m.querySelector('[data-mgr-team="level"]'),x=m.querySelector('[data-mgr-team="researchGeneral"]'),I=()=>{$&&x&&(x.value=String(C($.value)))};$?.addEventListener("input",I),I(),m.querySelectorAll("[data-mgr-region]").forEach(y=>y.addEventListener("click",()=>{const f=y.getAttribute("data-mgr-region");f!==i&&(j(m,r,i),o=String(m.querySelector('[data-mgr-team="name"]')?.value||"").trim(),i=f,u())})),e.querySelector("[data-mgr-save]")?.addEventListener("click",()=>{const y=m.querySelector('[data-mgr-team="name"]'),f=String(y?.value||"").trim();if(!f){L("\u8BF7\u586B\u5199\u8D44\u6599\u540D","error");return}if(j(m,r,i),!R({id:n.id||"",name:f,regions:r,primary:n.primary===!0})){L(`\u4FDD\u5B58\u5931\u8D25\uFF08\u53EF\u80FD\u5DF2\u8FBE\u4E0A\u9650 ${p} \u4EFD\uFF09`,"error");return}v.render?.(),s()}),e.querySelector("[data-mgr-back]")?.addEventListener("click",s)})};u()};s()}export{H as setSimProfileManagerApi};
