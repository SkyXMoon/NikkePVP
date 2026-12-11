let F={};const S="nikke:character-detail-refresh";let R=!1,w=!1,B=!1,T=!1,E=!1;function le(e={}){F=e||{}}function p(e){const d=F[e];if(typeof d!="function")throw new Error(`Missing character detail modals API: ${e}`);return d}function o(...e){return p("escapeHtml")(...e)}function r(...e){return p("localize")(...e)}function oe(...e){return p("getResearchLevelDefinitions")(...e)}function z(...e){return p("getResearchLevel")(...e)}function ne(...e){return p("setResearchLevel")(...e)}function H(...e){return p("getCharacterDetailCube")(...e)}function G(...e){return p("sanitizeDetailCubeType")(...e)}function re(...e){return p("sanitizeDetailCubeLevel")(...e)}function ce(...e){return p("saveCharacterDetailCube")(...e)}function ie(...e){return p("getCharacterDetailCubeLevelByType")(...e)}function se(...e){return p("getCharacterDetailCubeIconPath")(...e)}function I(...e){return p("getCharacterCollectibleDetail")(...e)}function de(...e){return p("saveCharacterCollectibleDetail")(...e)}function K(...e){return p("sanitizeCollectibleLevel")(...e)}function x(...e){return p("getCharacterEquipmentLevel")(...e)}function J(...e){return p("saveCharacterEquipmentLevel")(...e)}function ue(...e){return p("saveCharacterEquipmentAffixes")(...e)}function V(e,d){try{return p("getEquipmentAffixPercentByTier")(e,d)}catch{return null}}function pe(){return p("getEquipmentAffixStatDefs")()}function Pe(...e){return p("sanitizeEquipmentLevel")(...e)}function Ae(...e){return p("getCharacterBondLevel")(...e)}function ve(...e){return p("getCharacterMaxBondLevel")(...e)}function De(...e){return p("saveCharacterBondLevel")(...e)}function j(...e){return p("getCharacterDetailLevel")(...e)}function he(...e){return p("getCharacterDetailLevelMax")(...e)}function be(...e){return p("saveCharacterDetailLevel")(...e)}function X(...e){return p("getCharacterBreakthroughCoreDetail")(...e)}function me(...e){return p("sanitizeBreakthroughCount")(...e)}function fe(...e){return p("sanitizeCoreEnhanceLevel")(...e)}function ge(...e){return p("saveCharacterBreakthroughCoreDetail")(...e)}function ye(){return p("getCharacterDetailCubeOptions")()}function $(...e){return p("markCharacterDetailPanelDirty")(...e)}function D(e,d){if(!e)return;e.dataset.lastCommittedValue=e.value||"";const i=()=>{const t=e.value||"";e.dataset.lastCommittedValue!==t&&(d(),e.dataset.lastCommittedValue=e.value||"")};e.addEventListener("change",i),e.addEventListener("blur",i),e.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),i(),e.blur())})}function Q(){const e=R;R=!1,document.querySelector(".research-level-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function U(){const e=B;B=!1,document.querySelector(".collectible-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function W(){const e=T;T=!1,document.querySelector(".detail-cube-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function Y(){document.querySelector(".bond-level-modal-backdrop")?.remove()}function Z(){document.querySelector(".character-level-modal-backdrop")?.remove()}function ee(){const e=w;w=!1,document.querySelector(".equipment-level-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function te(){document.querySelector(".breakthrough-core-modal-backdrop")?.remove()}function Le(){Q(),R=!1;const e=j(),d=Number(e)>=400,i=document.createElement("div");i.className="help-modal-backdrop research-level-modal-backdrop",i.innerHTML=`
    <section class="help-modal research-level-modal" role="dialog" aria-modal="true" aria-label="${o(r("\u7814\u7A76\u7B49\u7EA7","Research levels"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Research</span>
          <strong>${o(r("\u7814\u7A76\u7B49\u7EA7","Research levels"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${o(r("\u5173\u95ED\u7814\u7A76\u7B49\u7EA7","Close research levels"))}">X</button>
      </div>
    <div class="research-level-grid">
      ${oe().map(t=>`
          <label class="research-level-field">
            <span>
              ${t.icon?`<img src="${o(t.icon)}" alt="" aria-hidden="true" class="research-level-icon" loading="lazy" />`:""}
              ${o(t.key==="general"&&d?`${t.label} (${r("\u81EA\u52A8\u586B\u5199","Auto")})`:t.label)}
            </span>
            <input type="number" min="1" max="999" step="1" value="${o(z(t.key))}" data-research-level-input="${o(t.key)}"${t.key==="general"?" disabled":""} />
          </label>
        `).join("")}
      </div>
    </section>
  `,i.addEventListener("pointerdown",t=>t.stopPropagation()),i.addEventListener("click",t=>{t.stopPropagation()}),i.querySelector(".research-level-modal")?.addEventListener("click",t=>t.stopPropagation()),i.querySelector(".research-level-modal")?.addEventListener("pointerdown",t=>t.stopPropagation()),i.querySelector(".help-modal-close")?.addEventListener("click",t=>{t.stopPropagation(),Q()}),i.querySelectorAll("[data-research-level-input]").forEach(t=>{D(t,()=>{const n=t.dataset.researchLevelInput,s=z(n);ne(n,t.value);const a=z(n);t.value=String(a),document.querySelectorAll(`[data-research-level-trigger="${CSS.escape(t.dataset.researchLevelInput)}"] small`).forEach(l=>{l.textContent=`LV.${z(t.dataset.researchLevelInput)}`}),a!==s&&(R=!0,$())})}),document.body.append(i)}function Ce(e,d=null){W(),T=!1;const i=H(e),t=i.level>0,n=document.createElement("div");n.className="help-modal-backdrop detail-cube-modal-backdrop",n.innerHTML=`
    <section class="help-modal detail-cube-modal" role="dialog" aria-modal="true" aria-label="${o(r("\u9B54\u65B9","Cube"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Cube</span>
          <strong>${o(r("\u9B54\u65B9","Cube"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${o(r("\u5173\u95ED\u9B54\u65B9","Close cube"))}">X</button>
      </div>
      <div class="detail-cube-form">
        <div class="detail-cube-type-grid" role="radiogroup" aria-label="${o(r("\u9B54\u65B9\u7C7B\u578B","Cube type"))}">
          <label class="detail-cube-type-option detail-cube-none-option${t?"":" is-selected"}" title="${o(r("\u65E0\u9B54\u65B9","No cube"))}">
            <input type="radio" name="detail-cube-type" value="none" data-detail-cube-none ${t?"":"checked"} />
            <span>${o(r("\u65E0\u9B54\u65B9","No cube"))}</span>
          </label>
          ${ye().map(a=>`
            <label class="detail-cube-type-option${t&&i.type===a.type?" is-selected":""}" title="${o(r(a.name,a.enName))}">
              <input type="radio" name="detail-cube-type" value="${o(a.id)}" data-detail-cube-type ${t&&i.type===a.type?"checked":""} />
              <img src="${o(se(a.type))}" alt="" aria-hidden="true" loading="lazy" />
              <span>${o(r(a.name,a.enName))}</span>
            </label>
          `).join("")}
        </div>
        <label class="detail-cube-level-field">
          <span>${o(r("\u9B54\u65B9\u7B49\u7EA7\uFF081-15\uFF09","Cube level (1-15)"))}</span>
          <input type="number" min="1" max="15" step="1" value="${o(t?i.level:1)}" data-detail-cube-level-input ${t?"":"disabled"} />
        </label>
      </div>
    </section>
  `;const s=()=>{const a=n.querySelector("[data-detail-cube-none]"),l=n.querySelector("[data-detail-cube-level-input]"),c=n.querySelector("[data-detail-cube-type]:checked"),b=a?.checked||c?.value==="none",m=G(b?i.type:c?.value),y=b?0:Math.max(1,re(l?.value||1)),N=H(e);ce(e,{type:m,level:y});const P=H(e);l&&(l.disabled=y<=0,l.value=String(y>0?y:1)),n.querySelector(".detail-cube-none-option")?.classList.toggle("is-selected",y<=0),n.querySelectorAll(".detail-cube-type-option").forEach(A=>{const M=A.querySelector("[data-detail-cube-type]");M&&A.classList.toggle("is-selected",y>0&&M.checked)}),(N.type!==P.type||N.level!==P.level)&&(T=!0,$()),d?.(H(e))};n.addEventListener("pointerdown",a=>a.stopPropagation()),n.addEventListener("click",a=>a.stopPropagation()),n.querySelector(".detail-cube-modal")?.addEventListener("click",a=>a.stopPropagation()),n.querySelector(".detail-cube-modal")?.addEventListener("pointerdown",a=>a.stopPropagation()),n.querySelector(".help-modal-close")?.addEventListener("click",a=>{a.stopPropagation(),W()}),n.querySelectorAll("input[name='detail-cube-type']").forEach(a=>a.addEventListener("change",()=>{const l=n.querySelector("[data-detail-cube-none]"),c=n.querySelector("[data-detail-cube-level-input]");if(c){if(a.value==="none")c.disabled=!0,c.value="1";else{c.disabled=!1;const b=ie(a.value);c.value=String(b>0?b:1)}l&&(l.checked=a.value==="none")}s()})),D(n.querySelector("[data-detail-cube-level-input]"),s),document.body.append(n)}function ke(e,d=null){U(),B=!1;const i=I(e),t=document.createElement("div");t.className="help-modal-backdrop collectible-modal-backdrop",t.innerHTML=`
    <section class="help-modal collectible-modal" role="dialog" aria-modal="true" aria-label="${o(r("\u6536\u85CF\u54C1","Collectible"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Collectible</span>
          <strong>${o(r("\u6536\u85CF\u54C1","Collectible"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${o(r("\u5173\u95ED\u6536\u85CF\u54C1","Close collectible"))}">X</button>
      </div>
      <div class="collectible-form">
        <div class="collectible-rarity-options">
          ${["R","SR","SSR"].map(l=>`
            <label class="collectible-rarity-option is-${l.toLowerCase()}${i.rarity===l?" is-selected":""}">
              <input type="radio" name="collectible-rarity" value="${l}" ${i.rarity===l?"checked":""} />
              <span>${l}</span>
            </label>
          `).join("")}
        </div>
        <label class="collectible-level-field">
          <span>${o(r("\u7B49\u7EA7","Level"))}</span>
          <input type="number" min="${i.rarity==="SSR"?1:0}" max="${i.rarity==="SSR"?3:15}" step="1" value="${o(i.level)}" data-collectible-level-input />
        </label>
      </div>
    </section>
  `;const n=()=>{const l=t.querySelector("input[name='collectible-rarity']:checked")?.value||"R",c=t.querySelector("[data-collectible-level-input]")?.value||0,b=I(e);de(e,{rarity:l,level:c});const m=I(e);(b.rarity!==m.rarity||b.level!==m.level)&&(B=!0,$()),d?.(I(e))};t.addEventListener("pointerdown",l=>l.stopPropagation()),t.addEventListener("click",l=>{l.stopPropagation()}),t.querySelector(".collectible-modal")?.addEventListener("click",l=>l.stopPropagation()),t.querySelector(".collectible-modal")?.addEventListener("pointerdown",l=>l.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",l=>{l.stopPropagation(),U()});const s=()=>t.querySelector("input[name='collectible-rarity']:checked")?.value||"R",a=()=>{const l=t.querySelector("[data-collectible-level-input]");if(!l)return;const c=s();l.min=c==="SSR"?"1":"0",l.max=c==="SSR"?"3":"15";const b=K(l.value,c);String(b)!==l.value&&(l.value=String(b))};t.querySelectorAll("input[name='collectible-rarity']").forEach(l=>{l.addEventListener("change",()=>{t.querySelectorAll(".collectible-rarity-option").forEach(c=>c.classList.toggle("is-selected",c.querySelector("input")?.checked)),a(),n()})}),D(t.querySelector("[data-collectible-level-input]"),()=>{const l=t.querySelector("[data-collectible-level-input]"),c=K(l.value,s());String(c)!==l.value&&(l.value=String(c)),n()}),document.body.append(t)}function $e(e,d,i=null){ee(),w=!1;const t=x(e,d?.part,d?.level),n=document.createElement("div");n.className="help-modal-backdrop equipment-level-modal-backdrop",n.innerHTML=`
    <section class="help-modal equipment-level-modal" role="dialog" aria-modal="true" aria-label="${o(r("\u88C5\u5907\u7B49\u7EA7","Equipment level"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Equipment</span>
          <strong>${o(r(`${d?.slot||"\u88C5\u5907"}\u7B49\u7EA7`,`${d?.slot||"Equipment"} level`))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${o(r("\u5173\u95ED\u88C5\u5907\u7B49\u7EA7","Close equipment level"))}">X</button>
      </div>
      <div class="equipment-level-options">
        ${Array.from({length:6},(a,l)=>`
          <button class="equipment-level-option${l===t?" is-selected":""}" type="button" data-equipment-level-option="${l}">
            <span>LV.</span><strong>${l}</strong>
          </button>
        `).join("")}
      </div>
    </section>
  `;const s=a=>{const l=x(e,d?.part,d?.level);J(e,d?.part,a);const c=x(e,d?.part,d?.level);n.querySelectorAll("[data-equipment-level-option]").forEach(b=>{b.classList.toggle("is-selected",Number(b.dataset.equipmentLevelOption)===c)}),l!==c&&(w=!0,$()),i?.(c)};n.addEventListener("pointerdown",a=>a.stopPropagation()),n.addEventListener("click",a=>a.stopPropagation()),n.querySelector(".equipment-level-modal")?.addEventListener("click",a=>a.stopPropagation()),n.querySelector(".equipment-level-modal")?.addEventListener("pointerdown",a=>a.stopPropagation()),n.querySelector(".help-modal-close")?.addEventListener("click",a=>{a.stopPropagation(),ee()}),n.querySelectorAll("[data-equipment-level-option]").forEach(a=>{a.addEventListener("click",l=>{l.stopPropagation(),s(l.currentTarget.dataset.equipmentLevelOption)})}),document.body.append(n)}function Ne(){const e=E;E=!1,document.querySelector(".equipment-affix-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function _(){const e=E;E=!1,document.querySelector(".equipment-edit-modal-backdrop")?.remove(),e&&document.dispatchEvent(new CustomEvent(S))}function Ee(e,d,i=null){_(),E=!1;const t=pe(),n=d?.part,s=x(e,n,d?.level),a=Array.isArray(d?.affixes)?d.affixes.slice(0,3):[],l=Array.from({length:3},(u,v)=>a[v]||null),c=document.createElement("div");c.className="help-modal-backdrop equipment-edit-modal-backdrop";const b=u=>u.map((v,h)=>{const L=new Set(u.filter((g,f)=>f!==h&&g&&g.statNo!=null).map(g=>Number(g.statNo))),k=v&&v.statNo!=null?Number(v.statNo):null,C=v&&Number(v.tier??v.numericTier??0)||0,q=k!=null&&C>0?V(k,C):null;return`
      <div class="equipment-affix-row" data-affix-row="${h}">
        <select data-affix-stat="${h}" aria-label="${o(r(`\u8BCD\u6761 ${h+1} \u79CD\u7C7B`,`Affix ${h+1} type`))}">
          <option value="">${o(r("\u65E0","None"))}</option>
          ${t.map((g,f)=>`<option value="${f}"${k===f?" selected":""}${L.has(f)?" disabled":""}>${o(r(g.zh,g.en))}</option>`).join("")}
        </select>
        <select data-affix-tier="${h}" aria-label="${o(r(`\u8BCD\u6761 ${h+1} \u9636`,`Affix ${h+1} tier`))}"${k==null?" disabled":""}>
          ${Array.from({length:16},(g,f)=>{if(f===0)return`<option value="0"${f===C?" selected":""}>\u2014</option>`;const O=k==null?null:V(k,f),ae=O==null?`${f}${r("\u9636","T")}`:`${O.toFixed(2)}%`;return`<option value="${f}"${f===C?" selected":""}>${ae}</option>`}).join("")}
        </select>
        <span class="equipment-affix-percent" data-affix-percent="${h}">${C>0?`${C}${r("\u9636","T")}`:"\u2014"}</span>
      </div>`}).join("");c.innerHTML=`
    <section class="help-modal equipment-edit-modal" role="dialog" aria-modal="true" aria-label="${o(r("\u88C5\u5907\u8BBE\u7F6E","Equipment"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Equipment</span>
          <strong>${o(r(`${d?.slot||"\u88C5\u5907"}`,`${d?.slot||"Equipment"}`))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${o(r("\u5173\u95ED\u88C5\u5907\u8BBE\u7F6E","Close equipment"))}">X</button>
      </div>
      <div class="equipment-edit-body">
        <div class="equipment-edit-section-head">${o(r("\u7B49\u7EA7","Level"))}</div>
        <div class="equipment-level-options">
          ${Array.from({length:6},(u,v)=>`
            <button class="equipment-level-option${v===s?" is-selected":""}" type="button" data-equipment-level-option="${v}">
              <span>LV.</span><strong>${v}</strong>
            </button>
          `).join("")}
        </div>
        <div class="equipment-edit-section-head">${o(r("\u8BCD\u6761","Affixes"))}<small>${o(r("\u9009\u79CD\u7C7B\u4E0E\u9636\uFF0C\u6570\u503C\u81EA\u52A8\u786E\u5B9A\uFF1B\u540C\u7C7B\u4E0D\u53EF\u91CD\u590D","Pick type and tier; no duplicate types"))}</small></div>
        <div class="equipment-affix-rows" data-affix-rows>${b(l)}</div>
      </div>
    </section>
  `;const m=()=>{const u=[];for(let v=0;v<3;v+=1){const h=c.querySelector(`[data-affix-stat="${v}"]`),L=c.querySelector(`[data-affix-tier="${v}"]`);if(!h||h.value===""){u.push(null);continue}const k=Number(h.value),C=Math.max(0,Math.min(15,Number(L?.value)||0)),q=V(k,C),g=l[v],f=g&&Number(g.statNo)===k&&Number(g.numericPercent??g.value)||0;u.push({statNo:k,tier:C,value:q??f})}return u},y=()=>m().filter(Boolean),N=(u=null)=>{const v=c.querySelector("[data-affix-rows]");v&&(v.innerHTML=b(m()),A(),u&&c.querySelector(u)?.focus())},P=()=>{const u=y();ue(e,n,u),E=!0,$(),i?.(u)},A=()=>{c.querySelectorAll("[data-affix-stat]").forEach(u=>{u.addEventListener("change",v=>{v.stopPropagation();const h=Number(u.dataset.affixStat),L=u.value!=="";N(L?`[data-affix-tier="${h}"]`:`[data-affix-stat="${h}"]`),P()})}),c.querySelectorAll("[data-affix-tier]").forEach(u=>{u.addEventListener("change",v=>{v.stopPropagation();const h=Number(u.dataset.affixTier),L=c.querySelector(`[data-affix-stat="${h}"]`),k=L&&L.value!==""?Number(L.value):null,C=Number(u.value)||0,q=c.querySelector(`[data-affix-percent="${h}"]`);q&&(q.textContent=C>0?`${C}${r("\u9636","T")}`:"\u2014"),P()})})},M=u=>{const v=x(e,n,d?.level);J(e,n,u);const h=x(e,n,d?.level);c.querySelectorAll("[data-equipment-level-option]").forEach(L=>{L.classList.toggle("is-selected",Number(L.dataset.equipmentLevelOption)===h)}),v!==h&&(E=!0,$()),i?.(y())};c.addEventListener("pointerdown",u=>u.stopPropagation()),c.addEventListener("click",u=>{u.stopPropagation(),u.target===c&&_()}),c.querySelector(".help-modal-close")?.addEventListener("click",u=>{u.stopPropagation(),_()}),c.querySelectorAll("[data-equipment-level-option]").forEach(u=>{u.addEventListener("click",v=>{v.stopPropagation(),M(Number(v.currentTarget.dataset.equipmentLevelOption))})}),A(),document.body.append(c)}function qe(e,d=null){Y();const i=ve(e),t=document.createElement("div");t.className="help-modal-backdrop bond-level-modal-backdrop",t.innerHTML=`
    <section class="help-modal bond-level-modal" role="dialog" aria-modal="true" aria-label="${o(r("\u597D\u611F\u7B49\u7EA7","Bond level"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Bond</span>
          <strong>${o(r("\u597D\u611F\u7B49\u7EA7","Bond level"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${o(r("\u5173\u95ED\u597D\u611F\u7B49\u7EA7","Close bond level"))}">X</button>
      </div>
      <label class="bond-level-field">
        <span>${o(r("\u597D\u611F\u7B49\u7EA7","Bond level"))}</span>
        <input type="number" min="${o(i)}" max="${o(i)}" step="1" value="${o(i)}" data-bond-level-input disabled />
        <small>${o(r("\u5DF2\u81EA\u52A8\u8BBE\u7F6E\u4E3A\u6EE1","Auto set to max"))}</small>
      </label>
    </section>
  `,d?.(i),t.addEventListener("pointerdown",n=>n.stopPropagation()),t.addEventListener("click",n=>n.stopPropagation()),t.querySelector(".bond-level-modal")?.addEventListener("click",n=>n.stopPropagation()),t.querySelector(".bond-level-modal")?.addEventListener("pointerdown",n=>n.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",n=>{n.stopPropagation(),Y()}),document.body.append(t)}function Se(e=null){Z();const d=j(),i=he(),t=document.createElement("div");t.className="help-modal-backdrop character-level-modal-backdrop",t.innerHTML=`
    <section class="help-modal character-level-modal" role="dialog" aria-modal="true" aria-label="${o(r("\u89D2\u8272\u7B49\u7EA7","Character level"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Level</span>
          <strong>${o(r("\u5168\u89D2\u8272\u7B49\u7EA7","Global character level"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${o(r("\u5173\u95ED\u89D2\u8272\u7B49\u7EA7","Close character level"))}">X</button>
      </div>
      <label class="character-level-field">
        <span>${o(r(`\u5168\u89D2\u8272\u5171\u7528\u7B49\u7EA7\uFF081-${i}\uFF09`,`Shared level for all characters (1-${i})`))}</span>
        <input type="number" min="1" max="${o(i)}" step="1" value="${o(d)}" data-character-level-input />
      </label>
    </section>
  `;const n=()=>{const s=t.querySelector("[data-character-level-input]"),a=j();be(s?.value||400);const l=j();s&&(s.value=l),a!==l&&$(),e?.(l)};t.addEventListener("pointerdown",s=>s.stopPropagation()),t.addEventListener("click",s=>s.stopPropagation()),t.querySelector(".character-level-modal")?.addEventListener("click",s=>s.stopPropagation()),t.querySelector(".character-level-modal")?.addEventListener("pointerdown",s=>s.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",s=>{s.stopPropagation(),Z()}),D(t.querySelector("[data-character-level-input]"),n),document.body.append(t)}function xe(e,d=null){te();const i=X(e),t=document.createElement("div");t.className="help-modal-backdrop breakthrough-core-modal-backdrop",t.innerHTML=`
    <section class="help-modal breakthrough-core-modal" role="dialog" aria-modal="true" aria-label="${o(r("\u7A81\u7834\u4E0E\u6838\u5FC3\u5F3A\u5316","Breakthrough and core enhancement"))}">
      <div class="help-modal-head">
        <div>
          <span class="help-modal-kicker">Limit</span>
          <strong>${o(r("\u7A81\u7834\u4E0E\u6838\u5FC3\u5F3A\u5316","Breakthrough and core enhancement"))}</strong>
        </div>
        <button class="help-modal-close" type="button" aria-label="${o(r("\u5173\u95ED\u7A81\u7834\u8BBE\u7F6E","Close breakthrough settings"))}">X</button>
      </div>
      <div class="breakthrough-core-content">
        <div class="breakthrough-core-section">
          <span>${o(r("\u7A81\u7834\u6B21\u6570","Breakthrough count"))}</span>
          <div class="breakthrough-core-stars" role="group" aria-label="${o(r("\u9009\u62E9\u7A81\u7834\u6B21\u6570","Select breakthrough count"))}">
            ${Array.from({length:4},(s,a)=>`
              <button class="breakthrough-core-star-option${a===i.breakthroughCount?" is-selected":""}" type="button" data-breakthrough-count="${a}">
                ${a===0?o(r("\u65E0","None")):Array.from({length:a},()=>"&#10022;").join("")}
              </button>
            `).join("")}
          </div>
        </div>
        <label class="breakthrough-core-field">
          <span>${o(r("\u6838\u5FC3\u5F3A\u5316\uFF08\u9700 3 \u661F\u7A81\u7834\uFF09","Core enhancement (requires 3-star breakthrough)"))}</span>
          <input type="number" min="0" max="7" step="1" value="${o(i.coreEnhanceLevel)}" data-core-enhance-input ${i.breakthroughCount<3?"disabled":""} />
        </label>
      </div>
    </section>
  `;const n=(s=null)=>{const a=t.querySelector("[data-core-enhance-input]"),l=X(e),c=s===null?l.breakthroughCount:me(s),b=fe(a?.value||0,c);ge(e,{breakthroughCount:c,coreEnhanceLevel:b});const m=X(e);t.querySelectorAll("[data-breakthrough-count]").forEach(y=>{y.classList.toggle("is-selected",Number(y.dataset.breakthroughCount)===m.breakthroughCount)}),a&&(a.disabled=m.breakthroughCount<3,a.value=String(m.coreEnhanceLevel)),(l.breakthroughCount!==m.breakthroughCount||l.coreEnhanceLevel!==m.coreEnhanceLevel)&&$(),d?.(m)};t.addEventListener("pointerdown",s=>s.stopPropagation()),t.addEventListener("click",s=>s.stopPropagation()),t.querySelector(".breakthrough-core-modal")?.addEventListener("click",s=>s.stopPropagation()),t.querySelector(".breakthrough-core-modal")?.addEventListener("pointerdown",s=>s.stopPropagation()),t.querySelector(".help-modal-close")?.addEventListener("click",s=>{s.stopPropagation(),te()}),t.querySelectorAll("[data-breakthrough-count]").forEach(s=>{s.addEventListener("click",a=>{a.stopPropagation(),n(a.currentTarget.dataset.breakthroughCount)})}),D(t.querySelector("[data-core-enhance-input]"),()=>n(null)),document.body.append(t)}export{qe as openBondLevelModal,xe as openBreakthroughCoreModal,Se as openCharacterLevelModal,ke as openCollectibleModal,Ce as openDetailCubeModal,$e as openEquipmentLevelModal,Ee as openEquipmentEditModal,Le as openResearchLevelModal,le as setCharacterDetailModalsApi};
