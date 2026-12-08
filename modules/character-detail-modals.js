let x={};const g="nikke:character-detail-refresh";let y=!1,C=!1,L=!1,f=!1;function j(e={}){x=e||{}}function s(e){const u=x[e];if(typeof u!="function")throw new Error(`Missing character detail modals API: ${e}`);return u}function n(...e){return s("escapeHtml")(...e)}function i(...e){return s("localize")(...e)}function _(...e){return s("getResearchLevelDefinitions")(...e)}function k(...e){return s("getResearchLevel")(...e)}function O(...e){return s("setResearchLevel")(...e)}function E(...e){return s("getCharacterDetailCube")(...e)}function B(...e){return s("sanitizeDetailCubeType")(...e)}function G(...e){return s("sanitizeDetailCubeLevel")(...e)}function F(...e){return s("saveCharacterDetailCube")(...e)}function K(...e){return s("getCharacterDetailCubeLevelByType")(...e)}function J(...e){return s("getCharacterDetailCubeIconPath")(...e)}function $(...e){return s("getCharacterCollectibleDetail")(...e)}function Q(...e){return s("saveCharacterCollectibleDetail")(...e)}function w(...e){return s("sanitizeCollectibleLevel")(...e)}function q(...e){return s("getCharacterEquipmentLevel")(...e)}function U(...e){return s("saveCharacterEquipmentLevel")(...e)}function ue(...e){return s("sanitizeEquipmentLevel")(...e)}function pe(...e){return s("getCharacterBondLevel")(...e)}function W(...e){return s("getCharacterMaxBondLevel")(...e)}function ve(...e){return s("saveCharacterBondLevel")(...e)}function S(...e){return s("getCharacterDetailLevel")(...e)}function Y(...e){return s("getCharacterDetailLevelMax")(...e)}function Z(...e){return s("saveCharacterDetailLevel")(...e)}function D(...e){return s("getCharacterBreakthroughCoreDetail")(...e)}function ee(...e){return s("sanitizeBreakthroughCount")(...e)}function te(...e){return s("sanitizeCoreEnhanceLevel")(...e)}function ae(...e){return s("saveCharacterBreakthroughCoreDetail")(...e)}function le(){return s("getCharacterDetailCubeOptions")()}function b(...e){return s("markCharacterDetailPanelDirty")(...e)}function m(e,u){if(!e)return;e.dataset.lastCommittedValue=e.value||"";const r=()=>{const t=e.value||"";e.dataset.lastCommittedValue!==t&&(u(),e.dataset.lastCommittedValue=e.value||"")};e.addEventListener("change",r),e.addEventListener("blur",r),e.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),r(),e.blur())})}function N(){const e=y;y=!1,document.querySelector(".research-level-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(g))}function T(){const e=L;L=!1,document.querySelector(".collectible-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(g))}function z(){const e=f;f=!1,document.querySelector(".detail-cube-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(g))}function I(){document.querySelector(".bond-level-modal-backdrop")?.remove()}function H(){document.querySelector(".character-level-modal-backdrop")?.remove()}function V(){const e=C;C=!1,document.querySelector(".equipment-level-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(g))}function X(){document.querySelector(".breakthrough-core-modal-backdrop")?.remove()}function oe(){N(),y=!1;const e=S(),u=Number(e)>=400,r=document.createElement("div");r.className="help-modal-backdrop research-level-modal-backdrop",r.innerHTML=`
    <section class="help-modal research-level-modal" role="dialog" aria-modal="true" aria-label="${n(i("\u7814\u7A76\u7B49\u7EA7","Research levels"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Research</span>
          <strong>${n(i("\u7814\u7A76\u7B49\u7EA7","Research levels"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(i("\u5173\u95ED\u7814\u7A76\u7B49\u7EA7","Close research levels"))}">X</button>
      </div>
    <div class="research-level-grid">
      ${_().map(t=>`
          <label class="research-level-field">
            <span>
              ${t.icon?`<img src="${n(t.icon)}" alt="" aria-hidden="true" class="research-level-icon" loading="lazy" />`:""}
              ${n(t.key==="general"&&u?`${t.label} (${i("\u81EA\u52A8\u586B\u5199","Auto")})`:t.label)}
            </span>
            <input type="number" min="1" max="999" step="1" value="${n(k(t.key))}" data-research-level-input="${n(t.key)}"${t.key==="general"?" disabled":""} />
          </label>
        `).join("")}
      </div>
    </section>
  `,r.addEventListener("pointerdown",t=>t.stopPropagation()),r.addEventListener("click",t=>{t.stopPropagation()}),r.querySelector(".research-level-modal")?.addEventListener("click",t=>t.stopPropagation()),r.querySelector(".research-level-modal")?.addEventListener("pointerdown",t=>t.stopPropagation()),r.querySelector(".help-modal-close")?.addEventListener("click",t=>{t.stopPropagation(),N()}),r.querySelectorAll("[data-research-level-input]").forEach(t=>{m(t,()=>{const o=t.dataset.researchLevelInput,c=k(o);O(o,t.value);const a=k(o);t.value=String(a),document.querySelectorAll(`[data-research-level-trigger="${CSS.escape(t.dataset.researchLevelInput)}"] small`).forEach(l=>{l.textContent=`LV.${k(t.dataset.researchLevelInput)}`}),a!==c&&(y=!0,b())})}),document.body.append(r)}function ne(e,u=null){z(),f=!1;const r=E(e),t=r.level>0,o=document.createElement("div");o.className="help-modal-backdrop detail-cube-modal-backdrop",o.innerHTML=`
    <section class="help-modal detail-cube-modal" role="dialog" aria-modal="true" aria-label="${n(i("\u9B54\u65B9","Cube"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Cube</span>
          <strong>${n(i("\u9B54\u65B9","Cube"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(i("\u5173\u95ED\u9B54\u65B9","Close cube"))}">X</button>
      </div>
      <div class="detail-cube-form">
        <div class="detail-cube-type-grid" role="radiogroup" aria-label="${n(i("\u9B54\u65B9\u7C7B\u578B","Cube type"))}">
          <label class="detail-cube-type-option detail-cube-none-option${t?"":" is-selected"}" title="${n(i("\u65E0\u9B54\u65B9","No cube"))}">
            <input type="radio" name="detail-cube-type" value="none" data-detail-cube-none ${t?"":"checked"} />
            <span>${n(i("\u65E0\u9B54\u65B9","No cube"))}</span>
          </label>
          ${le().map(a=>`
            <label class="detail-cube-type-option${t&&r.type===a.type?" is-selected":""}" title="${n(i(a.name,a.enName))}">
              <input type="radio" name="detail-cube-type" value="${n(a.id)}" data-detail-cube-type ${t&&r.type===a.type?"checked":""} />
              <img src="${n(J(a.type))}" alt="" aria-hidden="true" loading="lazy" />
              <span>${n(i(a.name,a.enName))}</span>
            </label>
          `).join("")}
        </div>
        <label class="detail-cube-level-field">
          <span>${n(i("\u9B54\u65B9\u7B49\u7EA7\uFF081-15\uFF09","Cube level (1-15)"))}</span>
          <input type="number" min="1" max="15" step="1" value="${n(t?r.level:1)}" data-detail-cube-level-input ${t?"":"disabled"} />
        </label>
      </div>
    </section>
  `;const c=()=>{const a=o.querySelector("[data-detail-cube-none]"),l=o.querySelector("[data-detail-cube-level-input]"),d=o.querySelector("[data-detail-cube-type]:checked"),p=a?.checked||d?.value==="none",v=B(p?r.type:d?.value),h=p?0:Math.max(1,G(l?.value||1)),P=E(e);F(e,{type:v,level:h});const R=E(e);l&&(l.disabled=h<=0,l.value=String(h>0?h:1)),o.querySelector(".detail-cube-none-option")?.classList.toggle("is-selected",h<=0),o.querySelectorAll(".detail-cube-type-option").forEach(M=>{const A=M.querySelector("[data-detail-cube-type]");A&&M.classList.toggle("is-selected",h>0&&A.checked)}),(P.type!==R.type||P.level!==R.level)&&(f=!0,b()),u?.(E(e))};o.addEventListener("pointerdown",a=>a.stopPropagation()),o.addEventListener("click",a=>a.stopPropagation()),o.querySelector(".detail-cube-modal")?.addEventListener("click",a=>a.stopPropagation()),o.querySelector(".detail-cube-modal")?.addEventListener("pointerdown",a=>a.stopPropagation()),o.querySelector(".help-modal-close")?.addEventListener("click",a=>{a.stopPropagation(),z()}),o.querySelectorAll("input[name='detail-cube-type']").forEach(a=>a.addEventListener("change",()=>{const l=o.querySelector("[data-detail-cube-none]"),d=o.querySelector("[data-detail-cube-level-input]");if(d){if(a.value==="none")d.disabled=!0,d.value="1";else{d.disabled=!1;const p=K(a.value);d.value=String(p>0?p:1)}l&&(l.checked=a.value==="none")}c()})),m(o.querySelector("[data-detail-cube-level-input]"),c),document.body.append(o)}function re(e,u=null){T(),L=!1;const r=$(e),t=document.createElement("div");t.className="help-modal-backdrop collectible-modal-backdrop",t.innerHTML=`
    <section class="help-modal collectible-modal" role="dialog" aria-modal="true" aria-label="${n(i("\u6536\u85CF\u54C1","Collectible"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Collectible</span>
          <strong>${n(i("\u6536\u85CF\u54C1","Collectible"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(i("\u5173\u95ED\u6536\u85CF\u54C1","Close collectible"))}">X</button>
      </div>
      <div class="collectible-form">
        <div class="collectible-rarity-options">
          ${["R","SR","SSR"].map(l=>`
            <label class="collectible-rarity-option is-${l.toLowerCase()}${r.rarity===l?" is-selected":""}">
              <input type="radio" name="collectible-rarity" value="${l}" ${r.rarity===l?"checked":""} />
              <span>${l}</span>
            </label>
          `).join("")}
        </div>
        <label class="collectible-level-field">
          <span>${n(i("\u7B49\u7EA7","Level"))}</span>
          <input type="number" min="${r.rarity==="SSR"?1:0}" max="${r.rarity==="SSR"?3:15}" step="1" value="${n(r.level)}" data-collectible-level-input />
        </label>
      </div>
    </section>
  `;const o=()=>{const l=t.querySelector("input[name='collectible-rarity']:checked")?.value||"R",d=t.querySelector("[data-collectible-level-input]")?.value||0,p=$(e);Q(e,{rarity:l,level:d});const v=$(e);(p.rarity!==v.rarity||p.level!==v.level)&&(L=!0,b()),u?.($(e))};t.addEventListener("pointerdown",l=>l.stopPropagation()),t.addEventListener("click",l=>{l.stopPropagation()}),t.querySelector(".collectible-modal")?.addEventListener("click",l=>l.stopPropagation()),t.querySelector(".collectible-modal")?.addEventListener("pointerdown",l=>l.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",l=>{l.stopPropagation(),T()});const c=()=>t.querySelector("input[name='collectible-rarity']:checked")?.value||"R",a=()=>{const l=t.querySelector("[data-collectible-level-input]");if(!l)return;const d=c();l.min=d==="SSR"?"1":"0",l.max=d==="SSR"?"3":"15";const p=w(l.value,d);String(p)!==l.value&&(l.value=String(p))};t.querySelectorAll("input[name='collectible-rarity']").forEach(l=>{l.addEventListener("change",()=>{t.querySelectorAll(".collectible-rarity-option").forEach(d=>d.classList.toggle("is-selected",d.querySelector("input")?.checked)),a(),o()})}),m(t.querySelector("[data-collectible-level-input]"),()=>{const l=t.querySelector("[data-collectible-level-input]"),d=w(l.value,c());String(d)!==l.value&&(l.value=String(d)),o()}),document.body.append(t)}function ce(e,u,r=null){V(),C=!1;const t=q(e,u?.part,u?.level),o=document.createElement("div");o.className="help-modal-backdrop equipment-level-modal-backdrop",o.innerHTML=`
    <section class="help-modal equipment-level-modal" role="dialog" aria-modal="true" aria-label="${n(i("\u88C5\u5907\u7B49\u7EA7","Equipment level"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Equipment</span>
          <strong>${n(i(`${u?.slot||"\u88C5\u5907"}\u7B49\u7EA7`,`${u?.slot||"Equipment"} level`))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(i("\u5173\u95ED\u88C5\u5907\u7B49\u7EA7","Close equipment level"))}">X</button>
      </div>
      <div class="equipment-level-options">
        ${Array.from({length:6},(a,l)=>`
          <button class="equipment-level-option${l===t?" is-selected":""}" type="button" data-equipment-level-option="${l}">
            <span>LV.</span><strong>${l}</strong>
          </button>
        `).join("")}
      </div>
    </section>
  `;const c=a=>{const l=q(e,u?.part,u?.level);U(e,u?.part,a);const d=q(e,u?.part,u?.level);o.querySelectorAll("[data-equipment-level-option]").forEach(p=>{p.classList.toggle("is-selected",Number(p.dataset.equipmentLevelOption)===d)}),l!==d&&(C=!0,b()),r?.(d)};o.addEventListener("pointerdown",a=>a.stopPropagation()),o.addEventListener("click",a=>a.stopPropagation()),o.querySelector(".equipment-level-modal")?.addEventListener("click",a=>a.stopPropagation()),o.querySelector(".equipment-level-modal")?.addEventListener("pointerdown",a=>a.stopPropagation()),o.querySelector(".help-modal-close")?.addEventListener("click",a=>{a.stopPropagation(),V()}),o.querySelectorAll("[data-equipment-level-option]").forEach(a=>{a.addEventListener("click",l=>{l.stopPropagation(),c(l.currentTarget.dataset.equipmentLevelOption)})}),document.body.append(o)}function ie(e,u=null){I();const r=W(e),t=document.createElement("div");t.className="help-modal-backdrop bond-level-modal-backdrop",t.innerHTML=`
    <section class="help-modal bond-level-modal" role="dialog" aria-modal="true" aria-label="${n(i("\u597D\u611F\u7B49\u7EA7","Bond level"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Bond</span>
          <strong>${n(i("\u597D\u611F\u7B49\u7EA7","Bond level"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(i("\u5173\u95ED\u597D\u611F\u7B49\u7EA7","Close bond level"))}">X</button>
      </div>
      <label class="bond-level-field">
        <span>${n(i("\u597D\u611F\u7B49\u7EA7","Bond level"))}</span>
        <input type="number" min="${n(r)}" max="${n(r)}" step="1" value="${n(r)}" data-bond-level-input disabled />
        <small>${n(i("\u5DF2\u81EA\u52A8\u8BBE\u7F6E\u4E3A\u6EE1","Auto set to max"))}</small>
      </label>
    </section>
  `,u?.(r),t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("click",o=>o.stopPropagation()),t.querySelector(".bond-level-modal")?.addEventListener("click",o=>o.stopPropagation()),t.querySelector(".bond-level-modal")?.addEventListener("pointerdown",o=>o.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",o=>{o.stopPropagation(),I()}),document.body.append(t)}function se(e=null){H();const u=S(),r=Y(),t=document.createElement("div");t.className="help-modal-backdrop character-level-modal-backdrop",t.innerHTML=`
    <section class="help-modal character-level-modal" role="dialog" aria-modal="true" aria-label="${n(i("\u89D2\u8272\u7B49\u7EA7","Character level"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Level</span>
          <strong>${n(i("\u5168\u89D2\u8272\u7B49\u7EA7","Global character level"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(i("\u5173\u95ED\u89D2\u8272\u7B49\u7EA7","Close character level"))}">X</button>
      </div>
      <label class="character-level-field">
        <span>${n(i(`\u5168\u89D2\u8272\u5171\u7528\u7B49\u7EA7\uFF081-${r}\uFF09`,`Shared level for all characters (1-${r})`))}</span>
        <input type="number" min="1" max="${n(r)}" step="1" value="${n(u)}" data-character-level-input />
      </label>
    </section>
  `;const o=()=>{const c=t.querySelector("[data-character-level-input]"),a=S();Z(c?.value||400);const l=S();c&&(c.value=l),a!==l&&b(),e?.(l)};t.addEventListener("pointerdown",c=>c.stopPropagation()),t.addEventListener("click",c=>c.stopPropagation()),t.querySelector(".character-level-modal")?.addEventListener("click",c=>c.stopPropagation()),t.querySelector(".character-level-modal")?.addEventListener("pointerdown",c=>c.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",c=>{c.stopPropagation(),H()}),m(t.querySelector("[data-character-level-input]"),o),document.body.append(t)}function de(e,u=null){X();const r=D(e),t=document.createElement("div");t.className="help-modal-backdrop breakthrough-core-modal-backdrop",t.innerHTML=`
    <section class="help-modal breakthrough-core-modal" role="dialog" aria-modal="true" aria-label="${n(i("\u7A81\u7834\u4E0E\u6838\u5FC3\u5F3A\u5316","Breakthrough and core enhancement"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Limit</span>
          <strong>${n(i("\u7A81\u7834\u4E0E\u6838\u5FC3\u5F3A\u5316","Breakthrough and core enhancement"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(i("\u5173\u95ED\u7A81\u7834\u8BBE\u7F6E","Close breakthrough settings"))}">X</button>
      </div>
      <div class="breakthrough-core-content">
        <div class="breakthrough-core-section">
          <span>${n(i("\u7A81\u7834\u6B21\u6570","Breakthrough count"))}</span>
          <div class="breakthrough-core-stars" role="group" aria-label="${n(i("\u9009\u62E9\u7A81\u7834\u6B21\u6570","Select breakthrough count"))}">
            ${Array.from({length:4},(c,a)=>`
              <button class="breakthrough-core-star-option${a===r.breakthroughCount?" is-selected":""}" type="button" data-breakthrough-count="${a}">
                ${a===0?n(i("\u65E0","None")):Array.from({length:a},()=>"&#10022;").join("")}
              </button>
            `).join("")}
          </div>
        </div>
        <label class="breakthrough-core-field">
          <span>${n(i("\u6838\u5FC3\u5F3A\u5316\uFF08\u9700 3 \u661F\u7A81\u7834\uFF09","Core enhancement (requires 3-star breakthrough)"))}</span>
          <input type="number" min="0" max="7" step="1" value="${n(r.coreEnhanceLevel)}" data-core-enhance-input ${r.breakthroughCount<3?"disabled":""} />
        </label>
      </div>
    </section>
  `;const o=(c=null)=>{const a=t.querySelector("[data-core-enhance-input]"),l=D(e),d=c===null?l.breakthroughCount:ee(c),p=te(a?.value||0,d);ae(e,{breakthroughCount:d,coreEnhanceLevel:p});const v=D(e);t.querySelectorAll("[data-breakthrough-count]").forEach(h=>{h.classList.toggle("is-selected",Number(h.dataset.breakthroughCount)===v.breakthroughCount)}),a&&(a.disabled=v.breakthroughCount<3,a.value=String(v.coreEnhanceLevel)),(l.breakthroughCount!==v.breakthroughCount||l.coreEnhanceLevel!==v.coreEnhanceLevel)&&b(),u?.(v)};t.addEventListener("pointerdown",c=>c.stopPropagation()),t.addEventListener("click",c=>c.stopPropagation()),t.querySelector(".breakthrough-core-modal")?.addEventListener("click",c=>c.stopPropagation()),t.querySelector(".breakthrough-core-modal")?.addEventListener("pointerdown",c=>c.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",c=>{c.stopPropagation(),X()}),t.querySelectorAll("[data-breakthrough-count]").forEach(c=>{c.addEventListener("click",a=>{a.stopPropagation(),o(a.currentTarget.dataset.breakthroughCount)})}),m(t.querySelector("[data-core-enhance-input]"),()=>o(null)),document.body.append(t)}export{ie as openBondLevelModal,de as openBreakthroughCoreModal,se as openCharacterLevelModal,re as openCollectibleModal,ne as openDetailCubeModal,ce as openEquipmentLevelModal,oe as openResearchLevelModal,j as setCharacterDetailModalsApi};
