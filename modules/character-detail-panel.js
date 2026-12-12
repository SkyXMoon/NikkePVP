import{calculateCharacterDetailCombatPower as B,getCharacterBaseStatItems as R,getCharacterWeaponStatItems as ee,setCharacterDetailPowerActiveCharacter as te,setCharacterDetailStatsApi as ae}from"./character-detail-stats.js?v=V1.80.1269";let v={};function re(e={}){v=e||{},ae({...e,renderCharacterDetailPanel:D})}function a(e){const i=v[e];if(typeof i!="function")throw new Error(`Missing character detail panel API: ${e}`);return i}function ne(){return v.state||{}}function q(...e){return a("getCharacterEquipmentDetail")(...e)}function r(...e){return a("escapeHtml")(...e)}function s(...e){return a("localize")(...e)}function ie(...e){return a("isFavoriteCharacter")(...e)}function T(...e){return a("getCharacterDetailLevel")(...e)}function le(...e){return a("getCharacterClassResearchKey")(...e)}function oe(...e){return a("getCharacterCompanyResearchKey")(...e)}function H(...e){return a("getCharacterDetailCube")(...e)}function K(...e){return a("getCharacterCollectibleDetail")(...e)}function U(...e){return a("getCharacterBondLevel")(...e)}function _(...e){return a("getCharacterSkillLevels")(...e)}function z(...e){return a("getCharacterBreakthroughCoreDetail")(...e)}function se(...e){return a("getCharacterDetailPortraitUrl")(...e)}function ce(...e){return a("getCharacterDetailPanel")(...e)}function N(...e){return a("getCharacterDisplayName")(...e)}function ue(...e){return a("getRarityIconPath")(...e)}function x(...e){return a("getCharacterBreakthroughStarsMarkup")(...e)}function E(...e){return a("getCharacterDetailIconChip")(...e)}function de(...e){return a("getDetailElementIcon")(...e)}function pe(...e){return a("getDetailWeaponIcon")(...e)}function O(...e){return a("getCharacterDetailResearchChip")(...e)}function ge(...e){return a("getDetailClassIcon")(...e)}function V(...e){return a("getResearchLevel")(...e)}function he(...e){return a("getDetailCompanyIcon")(...e)}function fe(...e){return a("getDetailBurstIcon")(...e)}function F(...e){return a("getCharacterDetailCubeButtonContent")(...e)}function ve(...e){return a("getEquipmentAffixAt")(...e)}function ye(...e){return a("openResearchLevelModal")(...e)}function j(...e){return a("closeCharacterDetailPanel")(...e)}function be(...e){return a("openCollectibleModal")(...e)}function Ce(...e){return a("openSimpleSlotSettings")(...e)}function me(...e){return a("openDetailCubeModal")(...e)}function $e(...e){return a("openBondLevelModal")(...e)}function ke(...e){return a("openCharacterLevelModal")(...e)}function Le(...e){return a("openBreakthroughCoreModal")(...e)}function Se(...e){return a("openAccountModal")(...e)}function qe(...e){return a("sanitizeCharacterSkillLevel")(...e)}function Ee(...e){return a("saveCharacterSkillLevels")(...e)}function Ue(...e){return a("openEquipmentLevelModal")(...e)}function De(...e){return a("openEquipmentEditModal")(...e)}function y(...e){return a("markCharacterDetailPanelDirty")(...e)}function we(...e){return a("shareCharacterDetailImage")(...e)}function _e(...e){return a("toggleFavoriteCharacter")(...e)}function ze(...e){return a("renderCharacters")(...e)}function Pe(...e){return a("openCharacterEquipmentUploadModal")(...e)}function Ie(...e){return a("uploadCharacterEquipmentImage")(...e)}function W(...e){return a("scheduleCharacterDetailExportPreload")(...e)}async function Q(...e){const i=v.ensureExternalEquipmentApiKeyBeforeUpload;return typeof i=="function"?i(...e):!0}function Me(...e){const i=v.canEditThirdPartyCharacterData;return typeof i=="function"?!!i(...e):!0}function Ae(...e){const i=v.showThirdPartyReadOnlyNotice;typeof i=="function"&&i(...e)}function Be(e){return Array.from({length:3},(i,u)=>ve(e.affixes,u)).map(i=>i?`
        <div class="character-detail-affix${i.highlight?" is-highlight":""}${i.highlightLevel?` is-tier-${r(i.highlightLevel)}`:""}">
          <span>${r(i.name)}</span>
          <strong>${r(i.value)}</strong>
        </div>
      `:`
        <div class="character-detail-affix is-empty">${r(e.emptyText||s("\u672A\u83B7\u5F97\u6548\u679C","Effect not acquired"))}</div>
      `).join("")}function Re(e,i){const u=q(i);R(i,u).forEach(c=>{const h=e.querySelector(`[data-detail-base-stat="${c.key}"] strong`);h&&(h.textContent=c.value)})}function m(e,i){const u=q(i),c=B(i,u),h=e.querySelector(".character-detail-combat-power"),p=h?.querySelector("strong");p&&(p.textContent=String(c)),h?.setAttribute("aria-label",s(`\u6218\u6597\u529B ${c}`,`Combat power ${c}`)),Re(e,i),W(i)}function Te(e,i){if(!e)return;e.dataset.lastCommittedValue=e.value||"";const u=()=>{const c=e.value||"";e.dataset.lastCommittedValue!==c&&(i(),e.dataset.lastCommittedValue=e.value||"")};e.addEventListener("change",u),e.addEventListener("blur",u),e.addEventListener("keydown",c=>{c.key==="Enter"&&(c.preventDefault(),u(),e.blur())})}function D(e){const i=q(e),u=String(e?.rarity||"SSR").trim().toLowerCase(),c=["r","sr","ssr"].includes(u)?`is-rarity-${u}`:"is-rarity-ssr",h=!!ne().authSession?.accessToken,p=!Me(),g=p?' data-third-party-read-only aria-disabled="true"':"",$=p?' data-third-party-read-only readonly aria-readonly="true"':"",He=ie(e),X=h?`<p class="character-detail-equipment-empty">${r(s("\u672A\u540C\u6B65\u88C5\u5907\u6570\u636E","Equipment data not synced"))}</p>`:`<div class="character-detail-equipment-empty character-detail-equipment-login-empty">
        <span>${r(s("\u767B\u5F55\u540E\u53EF\u540C\u6B65\u88C5\u5907\u6570\u636E","Sign in to sync equipment data"))}</span>
        <button class="character-detail-login-button" type="button" data-character-detail-login>${r(s("\u767B\u5F55","Sign in"))}</button>
      </div>`,G=R(e,i),J=ee(e,i);te(e);const k=B(e,i),L=T(),w=le(e),P=oe(e),I=H(e),b=K(e),Y=U(e),S=_(e),Z=z(e),M=se(e),l=ce();l.__researchPowerHandler&&document.removeEventListener("nikke:character-detail-refresh",l.__researchPowerHandler),l.__researchPowerHandler=()=>{l.classList.contains("show")&&m(l,e)},document.addEventListener("nikke:character-detail-refresh",l.__researchPowerHandler),l.classList.remove("is-rarity-r","is-rarity-sr","is-rarity-ssr"),l.classList.add(c),l.classList.toggle("is-third-party-read-only",p),l.setAttribute("aria-label",e.name||N(e)),l.innerHTML=`
    <div class="character-detail-portrait" style="${M?`background-image: url('${r(M)}');`:""}"></div>
    <div class="character-detail-scrim"></div>
    <div class="character-detail-content">
      <header class="character-detail-header">
        <div class="character-detail-title-block">
          <div class="character-detail-name-row">
            <strong><img src="${r(ue(e))}" alt="${r(e.rarity||"SSR")}" loading="lazy" />${r(e.name||N(e))}</strong>
            <button class="character-detail-breakthrough-stars" type="button" data-breakthrough-core-trigger aria-label="${r(s("\u8BBE\u7F6E\u7A81\u7834\u4E0E\u6838\u5FC3\u5F3A\u5316","Set breakthrough and core enhancement"))}"${g}>${x(Z)}</button>
          </div>
        </div>
        <button class="character-detail-close" type="button" data-character-detail-close aria-label="${r(s("\u5173\u95ED\u8BE6\u60C5","Close details"))}">X</button>
        <button class="character-detail-level" type="button" data-character-level-trigger aria-label="${r(s(`\u8BBE\u7F6E\u7B49\u7EA7 ${L}`,`Set level ${L}`))}"${g}>
          <span>LV.</span><strong>${r(L)}</strong>
        </button>
      </header>
      <div class="character-detail-icons">
        <div class="character-detail-icon-list">
          ${E(de(e),e.element||"-","is-plain")}
          ${E(pe(e),e.weapon||"-")}
          ${O(ge(e),e.classType||"-",w,V(w),p)}
          ${O(he(e),e.company||"-",P,V(P),p)}
          ${E(fe(e),e.burstStage||"-","is-plain")}
        </div>
        <div class="character-detail-combat-power" aria-label="${r(s(`\u6218\u6597\u529B ${k}`,`Combat power ${k}`))}">
          <span>${r(s("\u6218\u6597\u529B","Power"))}</span>
          <strong>${r(String(k))}</strong>
        </div>
      </div>
      <section class="character-detail-base-stat-grid">
        ${G.map(t=>`
              <div class="character-detail-stat is-base-stat" data-detail-base-stat="${r(t.key)}">
                <span>${r(t.label)}</span>
                <strong>${r(t.value)}</strong>
              </div>
            `).join("")}
      </section>
      <section class="character-detail-weapon-stat-grid">
        ${J.map(t=>`
              <div class="character-detail-stat">
                <span>${r(t.label)}${t.bonus?`<em>${r(t.bonus)}</em>`:""}</span>
                <strong>${r(t.value)}</strong>
              </div>
            `).join("")}
      </section>
      <section class="character-detail-power-row">
        <button class="character-detail-cube${I.level>0?" has-cube-icon":""}" type="button" data-detail-cube-trigger${g}>
          ${F(I)}
        </button>
        <button class="character-detail-collectible ${`is-${String(b.rarity||"R").toLowerCase()}`}" type="button" data-collectible-trigger${g}>
          <img src="${r(b.icon)}" alt="" aria-hidden="true" loading="lazy" />
          <span>${r(b.name)}</span>
          <strong class="${`is-${String(b.rarity||"R").toLowerCase()}`}">${r(`Lv.${b.level}`)}</strong>
        </button>
        
      </section>
      <section class="character-detail-skill-row" aria-label="${r(s("\u6280\u80FD\u7B49\u7EA7","Skill levels"))}">
        <label>
          <span>${r(s("1\u6280\u80FD","Skill 1"))}</span>
          <input type="number" min="1" max="10" step="1" value="${r(S.skill1)}" data-skill-level-input="skill1"${$} />
        </label>
        <label>
          <span>${r(s("2\u6280\u80FD","Skill 2"))}</span>
          <input type="number" min="1" max="10" step="1" value="${r(S.skill2)}" data-skill-level-input="skill2"${$} />
        </label>
        <label>
          <span>${r(s("\u7206\u88C2\u6280\u80FD","Burst skill"))}</span>
          <input type="number" min="1" max="10" step="1" value="${r(S.burst)}" data-skill-level-input="burst"${$} />
        </label>
        <button class="character-detail-bond" type="button" data-bond-level-trigger${g}>
          <span>${r(s("\u597D\u611F","Bond"))}</span>
          <strong>${r(`Lv.${Y}`)}</strong>
        </button>
      </section>
      <section class="character-detail-equipment-grid">
        ${i.length?i.map(t=>`
              <article class="character-detail-equipment-card" data-equipment-edit-trigger="${r(t.part)}" role="button" tabindex="0" aria-label="${r(s(`\u7F16\u8F91${t.slot}\u7B49\u7EA7\u4E0E\u8BCD\u6761`,`Edit ${t.slot} level and affixes`))}"${g}>
                <div class="character-detail-equipment-icon">
                  <img src="${r(t.icon)}" alt="${r(t.slot)}" loading="lazy" />
                  <small>LV.${r(t.level)}</small>
                </div>
                <div class="character-detail-affixes" data-equipment-affixes="${r(t.part)}">
                  ${Be(t)}
                </div>
              </article>
              `).join(""):X}
      </section>
      <div class="character-detail-share-row">
        <button class="character-detail-share-button" type="button" data-simple-settings-trigger${g}>${r(s("\u7B80\u6D01\u67E5\u770B","Quick edit"))}</button>
        <button class="character-detail-share-button" type="button" data-character-detail-share>${s("\u5206\u4EAB\u56FE\u7247","Share image")}</button>
        <button class="character-detail-share-button" type="button" data-character-equipment-upload${g}>${s("\u4E0A\u4F20\u88C5\u5907\u56FE","Upload equipment")}</button>
        <input class="character-detail-equipment-upload-input" type="file" accept="image/*" data-character-equipment-file multiple hidden />
      </div>
    </div>
  `,p&&l.querySelectorAll("[data-third-party-read-only]").forEach(t=>{const n=o=>{o.type==="keydown"&&["Tab","Shift","Control","Alt","Meta"].includes(o.key)||(o.preventDefault(),o.stopImmediatePropagation(),Ae())};t.addEventListener("click",n,!0),t.matches("input")&&(t.addEventListener("keydown",n,!0),t.addEventListener("beforeinput",n,!0),t.addEventListener("paste",n,!0),t.addEventListener("drop",n,!0))}),l.querySelectorAll("[data-research-level-trigger]").forEach(t=>{t.addEventListener("click",ye)}),l.querySelector("[data-character-detail-close]")?.addEventListener("click",t=>{t.stopPropagation(),j()}),l.querySelector("[data-collectible-trigger]")?.addEventListener("click",()=>{const t=K(e);be(e,n=>{const o=l.querySelector("[data-collectible-trigger]"),d=`is-${String(n.rarity||"R").toLowerCase()}`;if(o){o.classList.remove("is-r","is-sr","is-ssr"),o.classList.add(d);const A=o.querySelector("img");A&&n.icon&&(A.src=n.icon)}const f=o?.querySelector("strong");f&&(f.classList.remove("is-r","is-sr","is-ssr"),f.classList.add(d),f.textContent=`Lv.${n.level}`),(t?.rarity!==n.rarity||t?.level!==n.level)&&y()})}),l.querySelector("[data-detail-cube-trigger]")?.addEventListener("click",()=>{const t=H(e);me(e,n=>{const o=l.querySelector("[data-detail-cube-trigger]");o&&(o.classList.toggle("has-cube-icon",n.level>0),o.innerHTML=F(n)),(t?.level!==n.level||t?.rarity!==n.rarity)&&y()})}),l.querySelector("[data-bond-level-trigger]")?.addEventListener("click",()=>{const t=U(e);$e(e,n=>{const o=l.querySelector("[data-bond-level-trigger] strong");o&&(o.textContent=`Lv.${n}`),t!==n&&y(),m(l,e)})}),l.querySelector("[data-character-level-trigger]")?.addEventListener("click",()=>{const t=T();ke(n=>{const o=l.querySelector("[data-character-level-trigger]"),d=o?.querySelector("strong");d&&(d.textContent=String(n)),t!==n&&y(),o?.setAttribute("aria-label",s(`\u8BBE\u7F6E\u7B49\u7EA7 ${n}`,`Set level ${n}`)),m(l,e)})}),l.querySelector("[data-breakthrough-core-trigger]")?.addEventListener("click",()=>{const t=z(e);Le(e,n=>{const o=l.querySelector("[data-breakthrough-core-trigger]");o&&(o.innerHTML=x(n)),(t?.breakthroughCount!==n?.breakthroughCount||t?.coreEnhanceLevel!==n?.coreEnhanceLevel)&&y(),m(l,e)})}),l.querySelector("[data-character-detail-login]")?.addEventListener("click",t=>{t.stopPropagation(),j(),Se("login")}),l.querySelectorAll("[data-skill-level-input]").forEach(t=>{Te(t,()=>{const n=_(e),o=t.dataset.skillLevelInput,d=qe(t.value);n[o]!==d&&(n[o]=d,Ee(e,n),y()),t.value=String(n[t.dataset.skillLevelInput]),m(l,e)})}),l.querySelectorAll("[data-equipment-edit-trigger]").forEach(t=>{const n=()=>{const o=t.dataset.equipmentEditTrigger,d=i.find(f=>f.part===o);d&&De(e,d,()=>D(e))};t.addEventListener("click",n),t.addEventListener("keydown",o=>{o.key!=="Enter"&&o.key!==" "||(o.preventDefault(),n())})}),l.querySelector("[data-character-detail-share]")?.addEventListener("click",()=>we(e)),l.querySelector("[data-simple-settings-trigger]")?.addEventListener("click",t=>{t.stopPropagation(),Ce(e)});const C=l.querySelector("[data-character-equipment-file]");return l.querySelector("[data-character-equipment-upload]")?.addEventListener("click",async()=>{await Q()&&Pe(e,C)}),C?.addEventListener("change",async()=>{if(!document.querySelector(".character-equipment-upload-backdrop")){if(!await Q()){C&&(C.value="");return}Ie(e,C)}}),W(e),l}export{D as renderCharacterDetailPanel,re as setCharacterDetailPanelApi};
