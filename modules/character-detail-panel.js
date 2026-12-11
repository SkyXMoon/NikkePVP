import{calculateCharacterDetailCombatPower as R,getCharacterBaseStatItems as T,getCharacterWeaponStatItems as te,setCharacterDetailPowerActiveCharacter as ae,setCharacterDetailStatsApi as re}from"./character-detail-stats.js?v=V1.80.1255";let v={};function ne(e={}){v=e||{},re({...e,renderCharacterDetailPanel:D})}function a(e){const i=v[e];if(typeof i!="function")throw new Error(`Missing character detail panel API: ${e}`);return i}function ie(){return v.state||{}}function S(...e){return a("getCharacterEquipmentDetail")(...e)}function r(...e){return a("escapeHtml")(...e)}function s(...e){return a("localize")(...e)}function le(...e){return a("isFavoriteCharacter")(...e)}function U(...e){return a("getCharacterDetailLevel")(...e)}function oe(...e){return a("getCharacterClassResearchKey")(...e)}function se(...e){return a("getCharacterCompanyResearchKey")(...e)}function H(...e){return a("getCharacterDetailCube")(...e)}function K(...e){return a("getCharacterCollectibleDetail")(...e)}function _(...e){return a("getCharacterBondLevel")(...e)}function x(...e){return a("getCharacterSkillLevels")(...e)}function z(...e){return a("getCharacterBreakthroughCoreDetail")(...e)}function ce(...e){return a("getCharacterDetailPortraitUrl")(...e)}function ue(...e){return a("getCharacterDetailPanel")(...e)}function N(...e){return a("getCharacterDisplayName")(...e)}function de(...e){return a("getRarityIconPath")(...e)}function F(...e){return a("getCharacterBreakthroughStarsMarkup")(...e)}function E(...e){return a("getCharacterDetailIconChip")(...e)}function ge(...e){return a("getDetailElementIcon")(...e)}function pe(...e){return a("getDetailWeaponIcon")(...e)}function O(...e){return a("getCharacterDetailResearchChip")(...e)}function he(...e){return a("getDetailClassIcon")(...e)}function V(...e){return a("getResearchLevel")(...e)}function fe(...e){return a("getDetailCompanyIcon")(...e)}function ve(...e){return a("getDetailBurstIcon")(...e)}function j(...e){return a("getCharacterDetailCubeButtonContent")(...e)}function be(...e){return a("getEquipmentAffixAt")(...e)}function ye(...e){return a("openResearchLevelModal")(...e)}function W(...e){return a("closeCharacterDetailPanel")(...e)}function Ce(...e){return a("openCollectibleModal")(...e)}function me(...e){return a("openDetailCubeModal")(...e)}function $e(...e){return a("openBondLevelModal")(...e)}function Le(...e){return a("openCharacterLevelModal")(...e)}function ke(...e){return a("openBreakthroughCoreModal")(...e)}function qe(...e){return a("openAccountModal")(...e)}function Se(...e){return a("sanitizeCharacterSkillLevel")(...e)}function Ee(...e){return a("saveCharacterSkillLevels")(...e)}function _e(...e){return a("openEquipmentLevelModal")(...e)}function De(...e){return a("openEquipmentEditModal")(...e)}function b(...e){return a("markCharacterDetailPanelDirty")(...e)}function we(...e){return a("shareCharacterDetailImage")(...e)}function Pe(...e){return a("toggleFavoriteCharacter")(...e)}function Ie(...e){return a("renderCharacters")(...e)}function Ae(...e){return a("openCharacterEquipmentUploadModal")(...e)}function Me(...e){return a("uploadCharacterEquipmentImage")(...e)}function X(...e){return a("scheduleCharacterDetailExportPreload")(...e)}async function G(...e){const i=v.ensureExternalEquipmentApiKeyBeforeUpload;return typeof i=="function"?i(...e):!0}function Be(...e){const i=v.canEditThirdPartyCharacterData;return typeof i=="function"?!!i(...e):!0}function Re(...e){const i=v.showThirdPartyReadOnlyNotice;typeof i=="function"&&i(...e)}function Te(e){return Array.from({length:3},(i,u)=>be(e.affixes,u)).map(i=>i?`
        <div class="character-detail-affix${i.highlight?" is-highlight":""}${i.highlightLevel?` is-tier-${r(i.highlightLevel)}`:""}">
          <span>${r(i.name)}</span>
          <strong>${r(i.value)}</strong>
        </div>
      `:`
        <div class="character-detail-affix is-empty">${r(e.emptyText||s("\u672A\u83B7\u5F97\u6548\u679C","Effect not acquired"))}</div>
      `).join("")}function Ue(e,i){const u=S(i);T(i,u).forEach(c=>{const p=e.querySelector(`[data-detail-base-stat="${c.key}"] strong`);p&&(p.textContent=c.value)})}function m(e,i){const u=S(i),c=R(i,u),p=e.querySelector(".character-detail-combat-power"),g=p?.querySelector("strong");g&&(g.textContent=String(c)),p?.setAttribute("aria-label",s(`\u6218\u6597\u529B ${c}`,`Combat power ${c}`)),Ue(e,i),X(i)}function He(e,i){if(!e)return;e.dataset.lastCommittedValue=e.value||"";const u=()=>{const c=e.value||"";e.dataset.lastCommittedValue!==c&&(i(),e.dataset.lastCommittedValue=e.value||"")};e.addEventListener("change",u),e.addEventListener("blur",u),e.addEventListener("keydown",c=>{c.key==="Enter"&&(c.preventDefault(),u(),e.blur())})}function D(e){const i=S(e),u=String(e?.rarity||"SSR").trim().toLowerCase(),c=["r","sr","ssr"].includes(u)?`is-rarity-${u}`:"is-rarity-ssr",p=!!ie().authSession?.accessToken,g=!Be(),h=g?' data-third-party-read-only aria-disabled="true"':"",$=g?' data-third-party-read-only readonly aria-readonly="true"':"",w=le(e),J=p?`<p class="character-detail-equipment-empty">${r(s("\u672A\u540C\u6B65\u88C5\u5907\u6570\u636E","Equipment data not synced"))}</p>`:`<div class="character-detail-equipment-empty character-detail-equipment-login-empty">
        <span>${r(s("\u767B\u5F55\u540E\u53EF\u540C\u6B65\u88C5\u5907\u6570\u636E","Sign in to sync equipment data"))}</span>
        <button class="character-detail-login-button" type="button" data-character-detail-login>${r(s("\u767B\u5F55","Sign in"))}</button>
      </div>`,Q=T(e,i),Y=te(e,i);ae(e);const L=R(e,i),k=U(),P=oe(e),I=se(e),A=H(e),y=K(e),Z=_(e),q=x(e),ee=z(e),M=ce(e),l=ue();l.__researchPowerHandler&&document.removeEventListener("nikke:character-detail-refresh",l.__researchPowerHandler),l.__researchPowerHandler=()=>{l.classList.contains("show")&&m(l,e)},document.addEventListener("nikke:character-detail-refresh",l.__researchPowerHandler),l.classList.remove("is-rarity-r","is-rarity-sr","is-rarity-ssr"),l.classList.add(c),l.classList.toggle("is-third-party-read-only",g),l.setAttribute("aria-label",e.name||N(e)),l.innerHTML=`
    <div class="character-detail-portrait" style="${M?`background-image: url('${r(M)}');`:""}"></div>
    <div class="character-detail-scrim"></div>
    <div class="character-detail-content">
      <header class="character-detail-header">
        <div class="character-detail-title-block">
          <div class="character-detail-name-row">
            <strong><img src="${r(de(e))}" alt="${r(e.rarity||"SSR")}" loading="lazy" />${r(e.name||N(e))}</strong>
            <button class="character-detail-breakthrough-stars" type="button" data-breakthrough-core-trigger aria-label="${r(s("\u8BBE\u7F6E\u7A81\u7834\u4E0E\u6838\u5FC3\u5F3A\u5316","Set breakthrough and core enhancement"))}"${h}>${F(ee)}</button>
          </div>
        </div>
        <button class="character-detail-close" type="button" data-character-detail-close aria-label="${r(s("\u5173\u95ED\u8BE6\u60C5","Close details"))}">X</button>
        <button class="character-detail-level" type="button" data-character-level-trigger aria-label="${r(s(`\u8BBE\u7F6E\u7B49\u7EA7 ${k}`,`Set level ${k}`))}"${h}>
          <span>LV.</span><strong>${r(k)}</strong>
        </button>
      </header>
      <div class="character-detail-icons">
        <div class="character-detail-icon-list">
          ${E(ge(e),e.element||"-","is-plain")}
          ${E(pe(e),e.weapon||"-")}
          ${O(he(e),e.classType||"-",P,V(P),g)}
          ${O(fe(e),e.company||"-",I,V(I),g)}
          ${E(ve(e),e.burstStage||"-","is-plain")}
        </div>
        <div class="character-detail-combat-power" aria-label="${r(s(`\u6218\u6597\u529B ${L}`,`Combat power ${L}`))}">
          <span>${r(s("\u6218\u6597\u529B","Power"))}</span>
          <strong>${r(String(L))}</strong>
        </div>
      </div>
      <section class="character-detail-base-stat-grid">
        ${Q.map(t=>`
              <div class="character-detail-stat is-base-stat" data-detail-base-stat="${r(t.key)}">
                <span>${r(t.label)}</span>
                <strong>${r(t.value)}</strong>
              </div>
            `).join("")}
      </section>
      <section class="character-detail-weapon-stat-grid">
        ${Y.map(t=>`
              <div class="character-detail-stat">
                <span>${r(t.label)}${t.bonus?`<em>${r(t.bonus)}</em>`:""}</span>
                <strong>${r(t.value)}</strong>
              </div>
            `).join("")}
      </section>
      <section class="character-detail-power-row">
        <button class="character-detail-cube${A.level>0?" has-cube-icon":""}" type="button" data-detail-cube-trigger${h}>
          ${j(A)}
        </button>
        <button class="character-detail-collectible ${`is-${String(y.rarity||"R").toLowerCase()}`}" type="button" data-collectible-trigger${h}>
          <img src="${r(y.icon)}" alt="" aria-hidden="true" loading="lazy" />
          <span>${r(y.name)}</span>
          <strong class="${`is-${String(y.rarity||"R").toLowerCase()}`}">${r(`Lv.${y.level}`)}</strong>
        </button>
        
      </section>
      <section class="character-detail-skill-row" aria-label="${r(s("\u6280\u80FD\u7B49\u7EA7","Skill levels"))}">
        <label>
          <span>${r(s("1\u6280\u80FD","Skill 1"))}</span>
          <input type="number" min="1" max="10" step="1" value="${r(q.skill1)}" data-skill-level-input="skill1"${$} />
        </label>
        <label>
          <span>${r(s("2\u6280\u80FD","Skill 2"))}</span>
          <input type="number" min="1" max="10" step="1" value="${r(q.skill2)}" data-skill-level-input="skill2"${$} />
        </label>
        <label>
          <span>${r(s("\u7206\u88C2\u6280\u80FD","Burst skill"))}</span>
          <input type="number" min="1" max="10" step="1" value="${r(q.burst)}" data-skill-level-input="burst"${$} />
        </label>
        <button class="character-detail-bond" type="button" data-bond-level-trigger${h}>
          <span>${r(s("\u597D\u611F","Bond"))}</span>
          <strong>${r(`Lv.${Z}`)}</strong>
        </button>
      </section>
      <section class="character-detail-equipment-grid">
        ${i.length?i.map(t=>`
              <article class="character-detail-equipment-card" data-equipment-edit-trigger="${r(t.part)}" role="button" tabindex="0" aria-label="${r(s(`\u7F16\u8F91${t.slot}\u7B49\u7EA7\u4E0E\u8BCD\u6761`,`Edit ${t.slot} level and affixes`))}"${h}>
                <div class="character-detail-equipment-icon">
                  <img src="${r(t.icon)}" alt="${r(t.slot)}" loading="lazy" />
                  <small>LV.${r(t.level)}</small>
                </div>
                <div class="character-detail-affixes" data-equipment-affixes="${r(t.part)}">
                  ${Te(t)}
                </div>
              </article>
              `).join(""):J}
      </section>
      <div class="character-detail-share-row">
        <button class="character-detail-share-button character-detail-favorite-button${w?" is-favorite":""}" type="button" data-character-detail-favorite>${r(w?s("\u53D6\u6D88\u6536\u85CF","Unfavorite"):s("\u52A0\u5165\u6536\u85CF","Add favorite"))}</button>
        <button class="character-detail-share-button" type="button" data-character-detail-share>${s("\u5206\u4EAB\u56FE\u7247","Share image")}</button>
        <button class="character-detail-share-button" type="button" data-character-equipment-upload${h}>${s("\u4E0A\u4F20\u88C5\u5907\u56FE","Upload equipment")}</button>
        <input class="character-detail-equipment-upload-input" type="file" accept="image/*" data-character-equipment-file multiple hidden />
      </div>
    </div>
  `,g&&l.querySelectorAll("[data-third-party-read-only]").forEach(t=>{const n=o=>{o.type==="keydown"&&["Tab","Shift","Control","Alt","Meta"].includes(o.key)||(o.preventDefault(),o.stopImmediatePropagation(),Re())};t.addEventListener("click",n,!0),t.matches("input")&&(t.addEventListener("keydown",n,!0),t.addEventListener("beforeinput",n,!0),t.addEventListener("paste",n,!0),t.addEventListener("drop",n,!0))}),l.querySelectorAll("[data-research-level-trigger]").forEach(t=>{t.addEventListener("click",ye)}),l.querySelector("[data-character-detail-close]")?.addEventListener("click",t=>{t.stopPropagation(),W()}),l.querySelector("[data-collectible-trigger]")?.addEventListener("click",()=>{const t=K(e);Ce(e,n=>{const o=l.querySelector("[data-collectible-trigger]"),d=`is-${String(n.rarity||"R").toLowerCase()}`;if(o){o.classList.remove("is-r","is-sr","is-ssr"),o.classList.add(d);const B=o.querySelector("img");B&&n.icon&&(B.src=n.icon)}const f=o?.querySelector("strong");f&&(f.classList.remove("is-r","is-sr","is-ssr"),f.classList.add(d),f.textContent=`Lv.${n.level}`),(t?.rarity!==n.rarity||t?.level!==n.level)&&b()})}),l.querySelector("[data-detail-cube-trigger]")?.addEventListener("click",()=>{const t=H(e);me(e,n=>{const o=l.querySelector("[data-detail-cube-trigger]");o&&(o.classList.toggle("has-cube-icon",n.level>0),o.innerHTML=j(n)),(t?.level!==n.level||t?.rarity!==n.rarity)&&b()})}),l.querySelector("[data-bond-level-trigger]")?.addEventListener("click",()=>{const t=_(e);$e(e,n=>{const o=l.querySelector("[data-bond-level-trigger] strong");o&&(o.textContent=`Lv.${n}`),t!==n&&b(),m(l,e)})}),l.querySelector("[data-character-level-trigger]")?.addEventListener("click",()=>{const t=U();Le(n=>{const o=l.querySelector("[data-character-level-trigger]"),d=o?.querySelector("strong");d&&(d.textContent=String(n)),t!==n&&b(),o?.setAttribute("aria-label",s(`\u8BBE\u7F6E\u7B49\u7EA7 ${n}`,`Set level ${n}`)),m(l,e)})}),l.querySelector("[data-breakthrough-core-trigger]")?.addEventListener("click",()=>{const t=z(e);ke(e,n=>{const o=l.querySelector("[data-breakthrough-core-trigger]");o&&(o.innerHTML=F(n)),(t?.breakthroughCount!==n?.breakthroughCount||t?.coreEnhanceLevel!==n?.coreEnhanceLevel)&&b(),m(l,e)})}),l.querySelector("[data-character-detail-login]")?.addEventListener("click",t=>{t.stopPropagation(),W(),qe("login")}),l.querySelectorAll("[data-skill-level-input]").forEach(t=>{He(t,()=>{const n=x(e),o=t.dataset.skillLevelInput,d=Se(t.value);n[o]!==d&&(n[o]=d,Ee(e,n),b()),t.value=String(n[t.dataset.skillLevelInput]),m(l,e)})}),l.querySelectorAll("[data-equipment-edit-trigger]").forEach(t=>{const n=()=>{const o=t.dataset.equipmentEditTrigger,d=i.find(f=>f.part===o);d&&De(e,d,()=>D(e))};t.addEventListener("click",n),t.addEventListener("keydown",o=>{o.key!=="Enter"&&o.key!==" "||(o.preventDefault(),n())})}),l.querySelector("[data-character-detail-share]")?.addEventListener("click",()=>we(e)),l.querySelector("[data-character-detail-favorite]")?.addEventListener("click",t=>{const n=t.currentTarget,o=Pe(e);n.classList.toggle("is-favorite",o),n.textContent=o?s("\u53D6\u6D88\u6536\u85CF","Unfavorite"):s("\u52A0\u5165\u6536\u85CF","Add favorite"),Ie()});const C=l.querySelector("[data-character-equipment-file]");return l.querySelector("[data-character-equipment-upload]")?.addEventListener("click",async()=>{await G()&&Ae(e,C)}),C?.addEventListener("change",async()=>{if(!document.querySelector(".character-equipment-upload-backdrop")){if(!await G()){C&&(C.value="");return}Me(e,C)}}),X(e),l}export{D as renderCharacterDetailPanel,ne as setCharacterDetailPanelApi};
