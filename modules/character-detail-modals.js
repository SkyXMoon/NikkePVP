let F={};const S="nikke:character-detail-refresh";let M=!1,w=!1,B=!1,T=!1,E=!1;function le(e={}){F=e||{}}function u(e){const s=F[e];if(typeof s!="function")throw new Error(`Missing character detail modals API: ${e}`);return s}function n(...e){return u("escapeHtml")(...e)}function r(...e){return u("localize")(...e)}function oe(...e){return u("getResearchLevelDefinitions")(...e)}function z(...e){return u("getResearchLevel")(...e)}function ne(...e){return u("setResearchLevel")(...e)}function H(...e){return u("getCharacterDetailCube")(...e)}function G(...e){return u("sanitizeDetailCubeType")(...e)}function re(...e){return u("sanitizeDetailCubeLevel")(...e)}function ce(...e){return u("saveCharacterDetailCube")(...e)}function ie(...e){return u("getCharacterDetailCubeLevelByType")(...e)}function se(...e){return u("getCharacterDetailCubeIconPath")(...e)}function I(...e){return u("getCharacterCollectibleDetail")(...e)}function de(...e){return u("characterSupportsSsrCollectible")(...e)}function ue(...e){return u("saveCharacterCollectibleDetail")(...e)}function K(...e){return u("sanitizeCollectibleLevel")(...e)}function x(...e){return u("getCharacterEquipmentLevel")(...e)}function J(...e){return u("saveCharacterEquipmentLevel")(...e)}function pe(...e){return u("saveCharacterEquipmentAffixes")(...e)}function O(e,s){try{return u("getEquipmentAffixPercentByTier")(e,s)}catch{return null}}function ve(){return u("getEquipmentAffixStatDefs")()}function Ae(...e){return u("sanitizeEquipmentLevel")(...e)}function De(...e){return u("getCharacterBondLevel")(...e)}function he(...e){return u("getCharacterMaxBondLevel")(...e)}function Ne(...e){return u("saveCharacterBondLevel")(...e)}function j(...e){return u("getCharacterDetailLevel")(...e)}function be(...e){return u("getCharacterDetailLevelMax")(...e)}function me(...e){return u("saveCharacterDetailLevel")(...e)}function V(...e){return u("getCharacterBreakthroughCoreDetail")(...e)}function fe(...e){return u("sanitizeBreakthroughCount")(...e)}function ge(...e){return u("sanitizeCoreEnhanceLevel")(...e)}function ye(...e){return u("saveCharacterBreakthroughCoreDetail")(...e)}function Le(){return u("getCharacterDetailCubeOptions")()}function $(...e){return u("markCharacterDetailPanelDirty")(...e)}function D(e,s){if(!e)return;e.dataset.lastCommittedValue=e.value||"";const c=()=>{const t=e.value||"";e.dataset.lastCommittedValue!==t&&(s(),e.dataset.lastCommittedValue=e.value||"")};e.addEventListener("change",c),e.addEventListener("blur",c),e.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),c(),e.blur())})}function Q(){const e=M;M=!1,document.querySelector(".research-level-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function U(){const e=B;B=!1,document.querySelector(".collectible-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function W(){const e=T;T=!1,document.querySelector(".detail-cube-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function Y(){document.querySelector(".bond-level-modal-backdrop")?.remove()}function Z(){document.querySelector(".character-level-modal-backdrop")?.remove()}function ee(){const e=w;w=!1,document.querySelector(".equipment-level-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function te(){document.querySelector(".breakthrough-core-modal-backdrop")?.remove()}function Ce(){Q(),M=!1;const e=j(),s=Number(e)>=400,c=document.createElement("div");c.className="help-modal-backdrop research-level-modal-backdrop",c.innerHTML=`
    <section class="help-modal research-level-modal" role="dialog" aria-modal="true" aria-label="${n(r("\u7814\u7A76\u7B49\u7EA7","Research levels"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Research</span>
          <strong>${n(r("\u7814\u7A76\u7B49\u7EA7","Research levels"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(r("\u5173\u95ED\u7814\u7A76\u7B49\u7EA7","Close research levels"))}">X</button>
      </div>
    <div class="research-level-grid">
      ${oe().map(t=>`
          <label class="research-level-field">
            <span>
              ${t.icon?`<img src="${n(t.icon)}" alt="" aria-hidden="true" class="research-level-icon" loading="lazy" />`:""}
              ${n(t.key==="general"&&s?`${t.label} (${r("\u81EA\u52A8\u586B\u5199","Auto")})`:t.label)}
            </span>
            <input type="number" min="1" max="999" step="1" value="${n(z(t.key))}" data-research-level-input="${n(t.key)}"${t.key==="general"?" disabled":""} />
          </label>
        `).join("")}
      </div>
    </section>
  `,c.addEventListener("pointerdown",t=>t.stopPropagation()),c.addEventListener("click",t=>{t.stopPropagation()}),c.querySelector(".research-level-modal")?.addEventListener("click",t=>t.stopPropagation()),c.querySelector(".research-level-modal")?.addEventListener("pointerdown",t=>t.stopPropagation()),c.querySelector(".help-modal-close")?.addEventListener("click",t=>{t.stopPropagation(),Q()}),c.querySelectorAll("[data-research-level-input]").forEach(t=>{D(t,()=>{const a=t.dataset.researchLevelInput,i=z(a);ne(a,t.value);const o=z(a);t.value=String(o),document.querySelectorAll(`[data-research-level-trigger="${CSS.escape(t.dataset.researchLevelInput)}"] small`).forEach(p=>{p.textContent=`LV.${z(t.dataset.researchLevelInput)}`}),o!==i&&(M=!0,$())})}),document.body.append(c)}function ke(e,s=null){W(),T=!1;const c=H(e),t=c.level>0,a=document.createElement("div");a.className="help-modal-backdrop detail-cube-modal-backdrop",a.innerHTML=`
    <section class="help-modal detail-cube-modal" role="dialog" aria-modal="true" aria-label="${n(r("\u9B54\u65B9","Cube"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Cube</span>
          <strong>${n(r("\u9B54\u65B9","Cube"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(r("\u5173\u95ED\u9B54\u65B9","Close cube"))}">X</button>
      </div>
      <div class="detail-cube-form">
        <div class="detail-cube-type-grid" role="radiogroup" aria-label="${n(r("\u9B54\u65B9\u7C7B\u578B","Cube type"))}">
          <label class="detail-cube-type-option detail-cube-none-option${t?"":" is-selected"}" title="${n(r("\u65E0\u9B54\u65B9","No cube"))}">
            <input type="radio" name="detail-cube-type" value="none" data-detail-cube-none ${t?"":"checked"} />
            <span>${n(r("\u65E0\u9B54\u65B9","No cube"))}</span>
          </label>
          ${Le().map(o=>`
            <label class="detail-cube-type-option${t&&c.type===o.type?" is-selected":""}" title="${n(r(o.name,o.enName))}">
              <input type="radio" name="detail-cube-type" value="${n(o.id)}" data-detail-cube-type ${t&&c.type===o.type?"checked":""} />
              <img src="${n(se(o.type))}" alt="" aria-hidden="true" loading="lazy" />
              <span>${n(r(o.name,o.enName))}</span>
            </label>
          `).join("")}
        </div>
        <label class="detail-cube-level-field">
          <span>${n(r("\u9B54\u65B9\u7B49\u7EA7\uFF081-15\uFF09","Cube level (1-15)"))}</span>
          <input type="number" min="1" max="15" step="1" value="${n(t?c.level:1)}" data-detail-cube-level-input ${t?"":"disabled"} />
        </label>
      </div>
    </section>
  `;const i=()=>{const o=a.querySelector("[data-detail-cube-none]"),p=a.querySelector("[data-detail-cube-level-input]"),l=a.querySelector("[data-detail-cube-type]:checked"),h=o?.checked||l?.value==="none",m=G(h?c.type:l?.value),f=h?0:Math.max(1,re(p?.value||1)),N=H(e);ce(e,{type:m,level:f});const P=H(e);p&&(p.disabled=f<=0,p.value=String(f>0?f:1)),a.querySelector(".detail-cube-none-option")?.classList.toggle("is-selected",f<=0),a.querySelectorAll(".detail-cube-type-option").forEach(A=>{const R=A.querySelector("[data-detail-cube-type]");R&&A.classList.toggle("is-selected",f>0&&R.checked)}),(N.type!==P.type||N.level!==P.level)&&(T=!0,$()),s?.(H(e))};a.addEventListener("pointerdown",o=>o.stopPropagation()),a.addEventListener("click",o=>o.stopPropagation()),a.querySelector(".detail-cube-modal")?.addEventListener("click",o=>o.stopPropagation()),a.querySelector(".detail-cube-modal")?.addEventListener("pointerdown",o=>o.stopPropagation()),a.querySelector(".help-modal-close")?.addEventListener("click",o=>{o.stopPropagation(),W()}),a.querySelectorAll("input[name='detail-cube-type']").forEach(o=>o.addEventListener("change",()=>{const p=a.querySelector("[data-detail-cube-none]"),l=a.querySelector("[data-detail-cube-level-input]");if(l){if(o.value==="none")l.disabled=!0,l.value="1";else{l.disabled=!1;const h=ie(o.value);l.value=String(h>0?h:1)}p&&(p.checked=o.value==="none")}i()})),D(a.querySelector("[data-detail-cube-level-input]"),i),document.body.append(a)}function $e(e,s=null){U(),B=!1;const c=I(e),t=de(e)?["R","SR","SSR"]:["R","SR"],a=document.createElement("div");a.className="help-modal-backdrop collectible-modal-backdrop",a.innerHTML=`
    <section class="help-modal collectible-modal" role="dialog" aria-modal="true" aria-label="${n(r("\u6536\u85CF\u54C1","Collectible"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Collectible</span>
          <strong>${n(r("\u6536\u85CF\u54C1","Collectible"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(r("\u5173\u95ED\u6536\u85CF\u54C1","Close collectible"))}">X</button>
      </div>
      <div class="collectible-form">
        <div class="collectible-rarity-options">
          ${t.map(l=>`
            <label class="collectible-rarity-option is-${l.toLowerCase()}${c.rarity===l?" is-selected":""}">
              <input type="radio" name="collectible-rarity" value="${l}" ${c.rarity===l?"checked":""} />
              <span>${l}</span>
            </label>
          `).join("")}
        </div>
        <label class="collectible-level-field">
          <span>${n(r("\u7B49\u7EA7","Level"))}</span>
          <input type="number" min="${c.rarity==="SSR"?1:0}" max="${c.rarity==="SSR"?3:15}" step="1" value="${n(c.level)}" data-collectible-level-input />
        </label>
      </div>
    </section>
  `;const i=()=>{const l=a.querySelector("input[name='collectible-rarity']:checked")?.value||"R",h=a.querySelector("[data-collectible-level-input]")?.value||0,m=I(e);ue(e,{rarity:l,level:h});const f=I(e);(m.rarity!==f.rarity||m.level!==f.level)&&(B=!0,$()),s?.(I(e))};a.addEventListener("pointerdown",l=>l.stopPropagation()),a.addEventListener("click",l=>{l.stopPropagation()}),a.querySelector(".collectible-modal")?.addEventListener("click",l=>l.stopPropagation()),a.querySelector(".collectible-modal")?.addEventListener("pointerdown",l=>l.stopPropagation()),a.querySelector(".help-modal-close")?.addEventListener("click",l=>{l.stopPropagation(),U()});const o=()=>a.querySelector("input[name='collectible-rarity']:checked")?.value||"R",p=()=>{const l=a.querySelector("[data-collectible-level-input]");if(!l)return;const h=o();l.min=h==="SSR"?"1":"0",l.max=h==="SSR"?"3":"15";const m=K(l.value,h);String(m)!==l.value&&(l.value=String(m))};a.querySelectorAll("input[name='collectible-rarity']").forEach(l=>{l.addEventListener("change",()=>{a.querySelectorAll(".collectible-rarity-option").forEach(h=>h.classList.toggle("is-selected",h.querySelector("input")?.checked)),p(),i()})}),D(a.querySelector("[data-collectible-level-input]"),()=>{const l=a.querySelector("[data-collectible-level-input]"),h=K(l.value,o());String(h)!==l.value&&(l.value=String(h)),i()}),document.body.append(a)}function Ee(e,s,c=null){ee(),w=!1;const t=x(e,s?.part,s?.level),a=document.createElement("div");a.className="help-modal-backdrop equipment-level-modal-backdrop",a.innerHTML=`
    <section class="help-modal equipment-level-modal" role="dialog" aria-modal="true" aria-label="${n(r("\u88C5\u5907\u7B49\u7EA7","Equipment level"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Equipment</span>
          <strong>${n(r(`${s?.slot||"\u88C5\u5907"}\u7B49\u7EA7`,`${s?.slot||"Equipment"} level`))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(r("\u5173\u95ED\u88C5\u5907\u7B49\u7EA7","Close equipment level"))}">X</button>
      </div>
      <div class="equipment-level-options">
        ${Array.from({length:6},(o,p)=>`
          <button class="equipment-level-option${p===t?" is-selected":""}" type="button" data-equipment-level-option="${p}">
            <span>LV.</span><strong>${p}</strong>
          </button>
        `).join("")}
      </div>
    </section>
  `;const i=o=>{const p=x(e,s?.part,s?.level);J(e,s?.part,o);const l=x(e,s?.part,s?.level);a.querySelectorAll("[data-equipment-level-option]").forEach(h=>{h.classList.toggle("is-selected",Number(h.dataset.equipmentLevelOption)===l)}),p!==l&&(w=!0,$()),c?.(l)};a.addEventListener("pointerdown",o=>o.stopPropagation()),a.addEventListener("click",o=>o.stopPropagation()),a.querySelector(".equipment-level-modal")?.addEventListener("click",o=>o.stopPropagation()),a.querySelector(".equipment-level-modal")?.addEventListener("pointerdown",o=>o.stopPropagation()),a.querySelector(".help-modal-close")?.addEventListener("click",o=>{o.stopPropagation(),ee()}),a.querySelectorAll("[data-equipment-level-option]").forEach(o=>{o.addEventListener("click",p=>{p.stopPropagation(),i(p.currentTarget.dataset.equipmentLevelOption)})}),document.body.append(a)}function Re(){const e=E;E=!1,document.querySelector(".equipment-affix-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function X(){const e=E;E=!1,document.querySelector(".equipment-edit-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function qe(e,s,c=null){X(),E=!1;const t=ve(),a=s?.part,i=x(e,a,s?.level),o=Array.isArray(s?.affixes)?s.affixes.slice(0,3):[],p=Array.from({length:3},(d,v)=>o[v]||null),l=document.createElement("div");l.className="help-modal-backdrop equipment-edit-modal-backdrop";const h=d=>d.map((v,b)=>{const L=new Set(d.filter((y,g)=>g!==b&&y&&y.statNo!=null).map(y=>Number(y.statNo))),k=v&&v.statNo!=null?Number(v.statNo):null,C=v&&Number(v.tier??v.numericTier??0)||0,q=k!=null&&C>0?O(k,C):null;return`
      <div class="equipment-affix-row" data-affix-row="${b}">
        <select data-affix-stat="${b}" aria-label="${n(r(`\u8BCD\u6761 ${b+1} \u79CD\u7C7B`,`Affix ${b+1} type`))}">
          <option value="">${n(r("\u65E0","None"))}</option>
          ${t.map((y,g)=>`<option value="${g}"${k===g?" selected":""}${L.has(g)?" disabled":""}>${n(r(y.zh,y.en))}</option>`).join("")}
        </select>
        <select data-affix-tier="${b}" aria-label="${n(r(`\u8BCD\u6761 ${b+1} \u9636`,`Affix ${b+1} tier`))}"${k==null?" disabled":""}>
          ${Array.from({length:16},(y,g)=>{if(g===0)return`<option value="0"${g===C?" selected":""}>\u2014</option>`;const _=k==null?null:O(k,g),ae=_==null?`${g}${r("\u9636","T")}`:`${_.toFixed(2)}%`;return`<option value="${g}"${g===C?" selected":""}>${ae}</option>`}).join("")}
        </select>
        <span class="equipment-affix-percent" data-affix-percent="${b}">${C>0?`${C}${r("\u9636","T")}`:"\u2014"}</span>
      </div>`}).join("");l.innerHTML=`
    <section class="help-modal equipment-edit-modal" role="dialog" aria-modal="true" aria-label="${n(r("\u88C5\u5907\u8BBE\u7F6E","Equipment"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Equipment</span>
          <strong>${n(r(`${s?.slot||"\u88C5\u5907"}`,`${s?.slot||"Equipment"}`))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(r("\u5173\u95ED\u88C5\u5907\u8BBE\u7F6E","Close equipment"))}">X</button>
      </div>
      <div class="equipment-edit-body">
        <div class="equipment-edit-section-head">${n(r("\u7B49\u7EA7","Level"))}</div>
        <div class="equipment-level-options">
          ${Array.from({length:6},(d,v)=>`
            <button class="equipment-level-option${v===i?" is-selected":""}" type="button" data-equipment-level-option="${v}">
              <span>LV.</span><strong>${v}</strong>
            </button>
          `).join("")}
        </div>
        <div class="equipment-edit-section-head">${n(r("\u8BCD\u6761","Affixes"))}<small>${n(r("\u9009\u79CD\u7C7B\u4E0E\u9636\uFF0C\u6570\u503C\u81EA\u52A8\u786E\u5B9A\uFF1B\u540C\u7C7B\u4E0D\u53EF\u91CD\u590D","Pick type and tier; no duplicate types"))}</small></div>
        <div class="equipment-affix-rows" data-affix-rows>${h(p)}</div>
      </div>
    </section>
  `;const m=()=>{const d=[];for(let v=0;v<3;v+=1){const b=l.querySelector(`[data-affix-stat="${v}"]`),L=l.querySelector(`[data-affix-tier="${v}"]`);if(!b||b.value===""){d.push(null);continue}const k=Number(b.value),C=Math.max(0,Math.min(15,Number(L?.value)||0)),q=O(k,C),y=p[v],g=y&&Number(y.statNo)===k&&Number(y.numericPercent??y.value)||0;d.push({statNo:k,tier:C,value:q??g})}return d},f=()=>m().filter(Boolean),N=(d=null)=>{const v=l.querySelector("[data-affix-rows]");v&&(v.innerHTML=h(m()),A(),d&&l.querySelector(d)?.focus())},P=()=>{const d=f();pe(e,a,d),E=!0,$(),c?.(d)},A=()=>{l.querySelectorAll("[data-affix-stat]").forEach(d=>{d.addEventListener("change",v=>{v.stopPropagation();const b=Number(d.dataset.affixStat),L=d.value!=="";N(L?`[data-affix-tier="${b}"]`:`[data-affix-stat="${b}"]`),P()})}),l.querySelectorAll("[data-affix-tier]").forEach(d=>{d.addEventListener("change",v=>{v.stopPropagation();const b=Number(d.dataset.affixTier),L=l.querySelector(`[data-affix-stat="${b}"]`),k=L&&L.value!==""?Number(L.value):null,C=Number(d.value)||0,q=l.querySelector(`[data-affix-percent="${b}"]`);q&&(q.textContent=C>0?`${C}${r("\u9636","T")}`:"\u2014"),P()})})},R=d=>{const v=x(e,a,s?.level);J(e,a,d);const b=x(e,a,s?.level);l.querySelectorAll("[data-equipment-level-option]").forEach(L=>{L.classList.toggle("is-selected",Number(L.dataset.equipmentLevelOption)===b)}),v!==b&&(E=!0,$()),c?.(f())};l.addEventListener("pointerdown",d=>d.stopPropagation()),l.addEventListener("click",d=>{d.stopPropagation(),d.target===l&&X()}),l.querySelector(".help-modal-close")?.addEventListener("click",d=>{d.stopPropagation(),X()}),l.querySelectorAll("[data-equipment-level-option]").forEach(d=>{d.addEventListener("click",v=>{v.stopPropagation(),R(Number(v.currentTarget.dataset.equipmentLevelOption))})}),A(),document.body.append(l)}function Se(e,s=null){Y();const c=he(e),t=document.createElement("div");t.className="help-modal-backdrop bond-level-modal-backdrop",t.innerHTML=`
    <section class="help-modal bond-level-modal" role="dialog" aria-modal="true" aria-label="${n(r("\u597D\u611F\u7B49\u7EA7","Bond level"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Bond</span>
          <strong>${n(r("\u597D\u611F\u7B49\u7EA7","Bond level"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(r("\u5173\u95ED\u597D\u611F\u7B49\u7EA7","Close bond level"))}">X</button>
      </div>
      <label class="bond-level-field">
        <span>${n(r("\u597D\u611F\u7B49\u7EA7","Bond level"))}</span>
        <input type="number" min="${n(c)}" max="${n(c)}" step="1" value="${n(c)}" data-bond-level-input disabled />
        <small>${n(r("\u5DF2\u81EA\u52A8\u8BBE\u7F6E\u4E3A\u6EE1","Auto set to max"))}</small>
      </label>
    </section>
  `,s?.(c),t.addEventListener("pointerdown",a=>a.stopPropagation()),t.addEventListener("click",a=>a.stopPropagation()),t.querySelector(".bond-level-modal")?.addEventListener("click",a=>a.stopPropagation()),t.querySelector(".bond-level-modal")?.addEventListener("pointerdown",a=>a.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",a=>{a.stopPropagation(),Y()}),document.body.append(t)}function xe(e=null){Z();const s=j(),c=be(),t=document.createElement("div");t.className="help-modal-backdrop character-level-modal-backdrop",t.innerHTML=`
    <section class="help-modal character-level-modal" role="dialog" aria-modal="true" aria-label="${n(r("\u89D2\u8272\u7B49\u7EA7","Character level"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Level</span>
          <strong>${n(r("\u5168\u89D2\u8272\u7B49\u7EA7","Global character level"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(r("\u5173\u95ED\u89D2\u8272\u7B49\u7EA7","Close character level"))}">X</button>
      </div>
      <label class="character-level-field">
        <span>${n(r(`\u5168\u89D2\u8272\u5171\u7528\u7B49\u7EA7\uFF081-${c}\uFF09`,`Shared level for all characters (1-${c})`))}</span>
        <input type="number" min="1" max="${n(c)}" step="1" value="${n(s)}" data-character-level-input />
      </label>
    </section>
  `;const a=()=>{const i=t.querySelector("[data-character-level-input]"),o=j();me(i?.value||400);const p=j();i&&(i.value=p),o!==p&&$(),e?.(p)};t.addEventListener("pointerdown",i=>i.stopPropagation()),t.addEventListener("click",i=>i.stopPropagation()),t.querySelector(".character-level-modal")?.addEventListener("click",i=>i.stopPropagation()),t.querySelector(".character-level-modal")?.addEventListener("pointerdown",i=>i.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",i=>{i.stopPropagation(),Z()}),D(t.querySelector("[data-character-level-input]"),a),document.body.append(t)}function Pe(e,s=null){te();const c=V(e),t=document.createElement("div");t.className="help-modal-backdrop breakthrough-core-modal-backdrop",t.innerHTML=`
    <section class="help-modal breakthrough-core-modal" role="dialog" aria-modal="true" aria-label="${n(r("\u7A81\u7834\u4E0E\u6838\u5FC3\u5F3A\u5316","Breakthrough and core enhancement"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Limit</span>
          <strong>${n(r("\u7A81\u7834\u4E0E\u6838\u5FC3\u5F3A\u5316","Breakthrough and core enhancement"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${n(r("\u5173\u95ED\u7A81\u7834\u8BBE\u7F6E","Close breakthrough settings"))}">X</button>
      </div>
      <div class="breakthrough-core-content">
        <div class="breakthrough-core-section">
          <span>${n(r("\u7A81\u7834\u6B21\u6570","Breakthrough count"))}</span>
          <div class="breakthrough-core-stars" role="group" aria-label="${n(r("\u9009\u62E9\u7A81\u7834\u6B21\u6570","Select breakthrough count"))}">
            ${Array.from({length:4},(i,o)=>`
              <button class="breakthrough-core-star-option${o===c.breakthroughCount?" is-selected":""}" type="button" data-breakthrough-count="${o}">
                ${o===0?n(r("\u65E0","None")):Array.from({length:o},()=>"&#10022;").join("")}
              </button>
            `).join("")}
          </div>
        </div>
        <label class="breakthrough-core-field">
          <span>${n(r("\u6838\u5FC3\u5F3A\u5316\uFF08\u9700 3 \u661F\u7A81\u7834\uFF09","Core enhancement (requires 3-star breakthrough)"))}</span>
          <input type="number" min="0" max="7" step="1" value="${n(c.coreEnhanceLevel)}" data-core-enhance-input ${c.breakthroughCount<3?"disabled":""} />
        </label>
      </div>
    </section>
  `;const a=(i=null)=>{const o=t.querySelector("[data-core-enhance-input]"),p=V(e),l=i===null?p.breakthroughCount:fe(i),h=ge(o?.value||0,l);ye(e,{breakthroughCount:l,coreEnhanceLevel:h});const m=V(e);t.querySelectorAll("[data-breakthrough-count]").forEach(f=>{f.classList.toggle("is-selected",Number(f.dataset.breakthroughCount)===m.breakthroughCount)}),o&&(o.disabled=m.breakthroughCount<3,o.value=String(m.coreEnhanceLevel)),(p.breakthroughCount!==m.breakthroughCount||p.coreEnhanceLevel!==m.coreEnhanceLevel)&&$(),s?.(m)};t.addEventListener("pointerdown",i=>i.stopPropagation()),t.addEventListener("click",i=>i.stopPropagation()),t.querySelector(".breakthrough-core-modal")?.addEventListener("click",i=>i.stopPropagation()),t.querySelector(".breakthrough-core-modal")?.addEventListener("pointerdown",i=>i.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",i=>{i.stopPropagation(),te()}),t.querySelectorAll("[data-breakthrough-count]").forEach(i=>{i.addEventListener("click",o=>{o.stopPropagation(),a(o.currentTarget.dataset.breakthroughCount)})}),D(t.querySelector("[data-core-enhance-input]"),()=>a(null)),document.body.append(t)}export{Se as openBondLevelModal,Pe as openBreakthroughCoreModal,xe as openCharacterLevelModal,$e as openCollectibleModal,ke as openDetailCubeModal,Ee as openEquipmentLevelModal,qe as openEquipmentEditModal,Ce as openResearchLevelModal,le as setCharacterDetailModalsApi};
