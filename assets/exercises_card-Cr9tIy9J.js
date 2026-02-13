import{i as p}from"./vendor-I1I71QQ2.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function s(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(r){if(r.ep)return;r.ep=!0;const n=s(r);fetch(r.href,n)}})();const d="favourite",R=e=>{localStorage.setItem(d,JSON.stringify(e))},L=e=>{try{return JSON.parse(localStorage.getItem(e))}catch(t){console.log(t.message)}},C=e=>{const t=L(d).filter(s=>s._id!==e);localStorage.removeItem(d),localStorage.setItem(d,JSON.stringify(t))},k="daily_quote",E="daily_quote_time",D=24*60*60*1e3;async function Q(){const e=localStorage.getItem(k),t=localStorage.getItem(E);if(e&&t&&Date.now()-Number(t)<D)return JSON.parse(e);try{const o=await(await fetch("https://your-energy.b.goit.study/api/quote")).json();return localStorage.setItem(k,JSON.stringify(o)),localStorage.setItem(E,Date.now().toString()),o}catch(s){return console.error("Error fetching quote:",s),e?JSON.parse(e):{quote:"No quote available",author:""}}}const U=async e=>{const{quote:t,author:s}=await Q();e.innerHTML=W(t,s)},W=(e,t)=>`
  <svg width="32" height="32" class="quote-text-icon">
    <use href="/courseworkInJs/symbol-defs.svg#icon-run"></use>
  </svg>
  <div>
    <h3 class="main-quote-title">Quote of the day</h3>
    <p class="main-quote-text">${e}</p>
    <p class="main-quote-author">${t}</p>
    <svg width="24" height="24" class="quote-text-icon-commas">
      <use href="/courseworkInJs/symbol-defs.svg#icon-commas"></use>
    </svg>
  </div>
`,_=window.PAGE,Y=document.querySelector(".header-nav-link-fav"),z=document.querySelector(".header-nav-link-home");_==="fav"&&Y.classList.add("active");_==="home"&&z.classList.add("active");const G=document.querySelector(".open-mobile-menu-btn"),K=document.querySelector(".close-mobile-menu-btn"),x=document.querySelector(".mobile-menu-wrapper"),V=document.querySelector(".mobile-menu");G.addEventListener("click",()=>{x.classList.add("is-open"),document.body.classList.add("not-scrollable")});K.addEventListener("click",()=>{$()});x.addEventListener("click",()=>{$()});V.addEventListener("click",e=>{e.stopPropagation()});function $(){x.classList.remove("is-open"),document.body.classList.remove("not-scrollable")}const a={cardSet:document.querySelector(".fav_card_list"),noCards:document.querySelector(".no_cards_wrapper"),quoteContainer:document.querySelector(".quote"),noCardsContainer:document.querySelector(".no_cards_wrapper-container"),paginationCards:document.querySelector(".pagination-cards")};let u=1;const S=8,j=(e,t)=>{const s=(t-1)*S,o=s+S;return e.slice(s,o)},X=(e=[])=>{const t=new Set;return e.filter(s=>!(s!=null&&s._id)||t.has(s._id)?!1:(t.add(s._id),!0))},q=e=>{const t=e.map(({name:s,_id:o,burnedCalories:r,bodyPart:n,target:i,time:A=3})=>{let H=`${r} / ${A} min`;return`
        <li class="exercise-information" data-id-card="${o}" data-component="fav_card">
          <div class="top-nav">
            <div>
              <p class="tag">Workout</p>
              <button
                name="trash"
                data-id-del-btn="${o}"
                data-action="delete_fav_card"
                class="trash-btn">
                <svg class="trash-icon" width="16" height="16">
                  <use href="/courseworkInJs/symbol-defs.svg#icon-trash"></use>
                </svg>
              </button>
            </div>

            <div class="actions">
              <button
                name="start"
                data-id-start-btn="${o}"
                data-action="start_exercise_btn"
                class="details-link">
                Start
                <svg class="arrow-icon" width="16" height="16">
                  <use href="/courseworkInJs/symbol-defs.svg#icon-arrow"></use>
                </svg>
              </button>
            </div>
          </div>

          <div class="exercise-header">
            <svg class="icon-man" width="24" height="24">
              <use href="/courseworkInJs/symbol-defs.svg#icon-run"></use>
            </svg>
            <h2 class="exercise-name">${s}</h2>
          </div>

          <ul class="exercise-details">
            <li><span>Burned calories:</span> ${H}</li>
            <li><span>Body part:</span> ${n}</li>
            <li><span>Target:</span> ${i}</li>
          </ul>
        </li>
      `}).join("");a.cardSet.innerHTML=t},Z=e=>{const t=e.target.closest('[data-action="start_exercise_btn"]'),s=e.target.closest('[data-action="delete_fav_card"]');if(!(!t&&!s)){if(s){C(s.dataset.idDelBtn),m();return}if(t){const r=(L(d)||[]).find(n=>n._id===t.dataset.idStartBtn);r&&P(r,!0,!0)}}};a.cardSet&&a.cardSet.addEventListener("click",Z);function ee(e){if(a.paginationCards){if(e<=1){a.paginationCards.innerHTML="";return}a.paginationCards.innerHTML=Array.from({length:e},(t,s)=>`
      <li>
        <button
          name="pagination"
          class="pagination-btn ${u===s+1?"active":""}"
          data-page="${s+1}">
          ${s+1}
        </button>
      </li>
    `).join("")}}a.paginationCards&&a.paginationCards.addEventListener("click",e=>{const t=e.target.closest(".pagination-btn");t&&(u=Number(t.dataset.page),m())});const m=()=>{if(!document.querySelector(".favourite_exercises"))return;const e=L(d)||[],t=X(e);if(!t.length){a.noCards.classList.remove("visually-hidden"),a.noCardsContainer.classList.remove("visually-hidden"),a.cardSet.classList.add("visually-hidden"),a.paginationCards.innerHTML="";return}if(a.noCards.classList.add("visually-hidden"),a.noCardsContainer.classList.add("visually-hidden"),a.cardSet.classList.remove("visually-hidden"),window.innerWidth<1440){const s=Math.ceil(t.length/S);u>s&&(u=s),q(j(t,u)),ee(s)}else q(t),a.paginationCards.innerHTML=""};window.addEventListener("resize",()=>{u=1,m()});m();U(a.quoteContainer);async function te(e,{email:t,rate:s,comment:o}){const r=`https://your-energy.b.goit.study/api/exercises/${e}/rating`;s=Number(s);const n=await fetch(r,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:t,rate:s,review:o})});if(!n.ok){const i=await n.json();throw new Error(i.message||"Rating failed")}return n.json()}const se=document.getElementById("form-close-btn"),y=document.querySelector(".backdrop"),M=document.querySelector("#user-email"),J=document.getElementById("user-comment");document.querySelector(".form-send-btn");const re=document.querySelector(".rating-wrapper"),T=document.querySelector(".rating-star-value"),ne=document.querySelector(".backdrop-form");let B=null,w=null;const c={rate:0,email:"",comment:""};function oe(){M.value="",J.value="",c.rate=0,c.comment="",c.email="",T.textContent="0.0",document.querySelectorAll(".rating-star-icons").forEach(t=>{t.style.fill="var(--white-20)"})}function F(e){e.key==="Escape"&&b(!0)}function b(e=!1){y.classList.remove("is-open"),document.removeEventListener("keydown",F),e&&w&&P(w)}se.addEventListener("click",()=>b(!0));y.addEventListener("click",e=>{e.target===y&&b(!0)});re.addEventListener("click",e=>{if(!e.target.dataset.id)return;c.rate=Number(e.target.dataset.id),T.textContent=`${c.rate}.0`;const t=document.querySelectorAll(".rating-star-icons");for(let s=0;s<5;s++)t[s].style.fill=s<c.rate?"var(--orange-color)":"var(--white-20)"});function ae(e,t=null){B=e,w=t,y.classList.add("is-open"),document.addEventListener("keydown",F)}ne.addEventListener("submit",async e=>{if(e.preventDefault(),c.email=M.value.trim(),c.comment=J.value.trim()||void 0,!c.rate){p.error({message:"Please select a rating",position:"topRight",color:"red"});return}if(!c.email){p.error({message:"Please enter your email",position:"topRight",color:"red"});return}try{await te(B,c),p.success({message:"Your rating is accepted",position:"topRight",color:"green"}),oe(),b(!0)}catch(t){p.error({message:`${t.message}`,position:"topRight",color:"red"})}});const f=document.querySelector(".exr-card-backdrop");let l=!1,g=[],I=JSON.parse(localStorage.getItem("favourite"));I&&I.forEach(e=>{g[0]||(g[0]=e),g.push(e)});let O=null;function v(e){return`${e.charAt(0).toUpperCase()}${e.slice(1)}`}function P(e,t=!1,s=!1){O=e,l=t,l||g.forEach(o=>{o._id===e._id&&(l=!0)}),ie(e),f.classList.add("card-is-open"),document.body.classList.add("not-scrollable"),document.addEventListener("keydown",N),l===!0&&(document.querySelector(".add-favourite-btn").innerHTML=`Remove from
          <svg class="heart-icon">
            <use href="/courseworkInJs/symbol-defs.svg#icon-heart"></use>
          </svg>`)}function ie(e,t){let s=e.rating;s%1===0&&(s+=".0"),s=parseFloat(s).toFixed(1);const o=`
    <div class="exr-card-cont">
      <button name="close" id="close-card" type="button" class="close-card-button">
      <svg class="close-card-icon"">
        <use href="/courseworkInJs/symbol-defs.svg#icon-x"></use>
      </svg>
      </button>
      <img src="${e.gifUrl}" alt="example-img" class="exr-image" />
      <div>
      <h3 class="exercise-name">${v(e.name)}</h3>
      <div class="rating-container">
        <ul class="star-rating-list">
          <li>
            <p class="rating-score">${s}</p>
          </li>
          <li>
            <svg class="star-rating-icon" width="14px" height="14px">
              <use href="/courseworkInJs/symbol-defs.svg#icon-star"></use>
            </svg>
          </li>
          <li>
            <svg class="star-rating-icon" width="14px" height="14px">
              <use href="/courseworkInJs/symbol-defs.svg#icon-star"></use>
            </svg>
          </li>
          <li>
            <svg class="star-rating-icon" width="14px" height="14px">
              <use href="/courseworkInJs/symbol-defs.svg#icon-star"></use>
            </svg>
          </li>
          <li>
            <svg class="star-rating-icon" width="14px" height="14px">
              <use href="/courseworkInJs/symbol-defs.svg#icon-star"></use>
            </svg>
          </li>
          <li>
            <svg class="star-rating-icon" width="14px" height="14px">
              <use href="/courseworkInJs/symbol-defs.svg#icon-star"></use>
            </svg>
          </li>
        </ul>
      </div>
      <div class="exr-information-container">
        <div class="exr-info-block">
          <p class="info-label">Target</p>
          <p class="exr-info" id="exr-target">${v(e.target)}</p>
        </div>
        <div class="exr-info-block">
          <p class="info-label">Body Part</p>
          <p class="exr-info" id="body-part">${v(e.bodyPart)}</p>
        </div>
        <div class="exr-info-block">
          <p class="info-label">Equipment</p>
          <p class="exr-info" id="exr-equip">${v(e.equipment)}</p>
        </div>
        <div class="exr-info-block">
          <p class="info-label">Popular</p>
          <p class="exr-info" id="exr-popularity">${e.popularity}</p>
        </div>
        <div class="exr-info-block">
          <p class="info-label">Burned Calories</p>
          <p class="exr-info" id="burned-cal">${e.burnedCalories}/${e.time} min</p>
        </div>
      </div>
      <p class="exr-description">${e.description}</p>
      <div class="buttons-cont">
        <button name="add-favorurite" class="add-favourite-btn">
          Add to favourites
          <svg class="heart-icon" width="20px" height="20px">
            <use href="/courseworkInJs/symbol-defs.svg#icon-heart"></use>
          </svg>
        </button>
        <button name="rating" class="give-rating-btn">Give a rating</button>
      </div>
    </div>`;f.innerHTML=o;const r=document.querySelectorAll(".star-rating-icon");for(let i=0;i<Math.round(e.rating);++i)r[i].style.fill="#eea10c";const n=document.querySelector(".add-favourite-btn");n.addEventListener("click",function(){l?(C(e._id),n.innerHTML=`Add to favourite
          <svg class="heart-icon" width="20px" height="20px">
            <use href="/courseworkInJs/symbol-defs.svg#icon-heart"></use>
          </svg>`,l=!1):(g.push(e),R(g),n.innerHTML=`Remove from
          <svg class="heart-icon" width="20px" height="20px">
            <use href="/courseworkInJs/symbol-defs.svg#icon-heart"></use>
          </svg>`,l=!0),m()}),document.getElementById("close-card").addEventListener("click",h),f.addEventListener("click",i=>{i.target===f&&h()}),document.querySelector(".give-rating-btn").addEventListener("click",()=>{h(),ae(e._id,O)})}function N(e){e.key==="Escape"&&h()}function h(){f.classList.remove("card-is-open"),document.body.classList.remove("not-scrollable"),document.removeEventListener("keydown",N)}export{U as d,P as h};
//# sourceMappingURL=exercises_card-Cr9tIy9J.js.map
