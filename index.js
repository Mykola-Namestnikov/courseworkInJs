import{d as q,h as F}from"./assets/exercises_card-Cr9tIy9J.js";import{i as u}from"./assets/vendor-I1I71QQ2.js";const s={filters:document.querySelector(".filters"),navButtons:document.querySelector(".nav-buttons"),musclesBtn:document.querySelector(".muscles-btn"),exercisesTitle:document.querySelector(".exercises-title"),searchForm:document.querySelector(".search-form"),loadMoreBtn:document.querySelector(".load-more-btn"),quoteContainer:document.querySelector(".quote"),pagination:document.querySelector(".pagination"),exercisesWrapper:document.querySelector(".exercises-div"),exercises:document.querySelector(".exercises-cards")};let B=window.innerWidth<768?9:12,C=window.innerWidth<768?8:10,n=1,d="Muscles",w="Muscles",g="",b="",h="",l=[];q(s.quoteContainer);S();s.musclesBtn.classList.add("active-btn");s.filters.addEventListener("click",I);s.exercises.addEventListener("click",N);s.searchForm.addEventListener("submit",A);var v;(v=s.loadMoreBtn)==null||v.addEventListener("click",loadMore);async function S(e=!0){e&&(n=1,s.exercises.innerHTML="");let t=`https://your-energy.b.goit.study/api/filters?filter=${d}&page=${n}&limit=${B}`;w.trim()&&(t+=`&name=${w}`);const a=await(await fetch(t)).json();if(!a.results.length){$();return}H(a.results),E(a.totalPages)}function H(e){const t=`
    <ul class="exercises">
      ${e.map(({name:i,filter:a,imgURL:r})=>`
            <li class="exercise">
              <img
                src="${r}?w=290&h=242"
                srcset="
                  ${r}?w=335&h=225 335w,
                  ${r}?w=225&h=225 225w,
                  ${r}?w=290&h=242 290w
                "
                sizes="(max-width: 767px) 335px,
                       (min-width: 768px) and (max-width: 1439px) 225px,
                       290px"
                alt="${i}"
                loading="lazy"
                class="exercise-image"
              />

              <div class="exercise-info">
                <h2 class="exercise-subtitle">
                  ${i[0].toUpperCase()+i.slice(1)}
                </h2>
                <p class="exercise-filter">${a}</p>
              </div>
            </li>
          `).join("")}
    </ul>
  `;s.exercises.insertAdjacentHTML("beforeend",t)}function I(e){var t;e.target.tagName==="BUTTON"&&((t=document.querySelector(".active-btn"))==null||t.classList.remove("active-btn"),e.target.classList.add("active-btn"),e.target.classList.contains("muscles-btn")?d="Muscles":e.target.classList.contains("bodyparts-btn")?d="Body parts":e.target.classList.contains("equipment-btn")&&(d="Equipment"),s.exercisesTitle.textContent="Exercises",s.searchForm.style.display="none",S(!0))}async function N(e){const t=e.target.closest(".exercise");if(!t)return;const i=t.querySelector(".exercise-filter"),a=t.querySelector(".exercise-subtitle");!i||!a||(b=i.textContent,h=a.textContent.toLowerCase(),s.exercisesTitle.innerHTML=`
    <ul class="exercises-title">
      Exercises / <span>${p(h)}</span>
    </ul>
  `,s.searchForm.style.display="block",n=1,s.exercises.innerHTML="",await y())}async function y(e=!0){e&&(l=[],s.exercises.innerHTML="");let t=b.toLowerCase();t==="body parts"&&(t="bodypart");let i=`
    https://your-energy.b.goit.study/api/exercises?
    ${t}=${h}
    &page=${n}
    &limit=${C}
  `.replace(/\s+/g,"");g&&(i+=`&keyword=${g}`);const r=await(await fetch(i)).json();if(!r.results.length&&e){$();return}l=[...l,...r.results],j(r.results),e&&E(r.totalPages)}async function j(e){s.exercises.innerHTML="",l=e;const t=`
    ${e.map(({name:i,_id:a,rating:r,burnedCalories:c,bodyPart:L,target:T,time:M})=>{let k=`${c} / ${M} min`;return r%1===0&&(r+=".0"),r=parseFloat(r).toFixed(1),`
            <li class="exercise-information" data-id-card="${a}">
              <div class="top-nav">
                <div>
                  <p class="tag">Workout</p>
                  <span class="rating">
                    ${r}
                    <svg class="star-icon" width="14" height="14">
                      <use href="/courseworkInJs/symbol-defs.svg#icon-star"></use>
                    </svg>
                  </span>
                </div>
                <button
                  name="start"
                  data-action="start"
                  data-id="${a}"
                  class="details-link">
                  Start
                  <svg class="arrow-icon" width="16" height="16">
                    <use href="/courseworkInJs/symbol-defs.svg#icon-arrow"></use>
                  </svg>
                </button>
              </div>
              <div class="exercise-header">
                <svg class="icon-man" fill="white" width="24" height="24">
                  <use href="/courseworkInJs/symbol-defs.svg#icon-run"></use>
                </svg>
                <h2 class="exercise-name">
                  ${p(i)}
                </h2>
              </div>
              <ul class="exercise-details">
                <li>
                  <span>Burned calories:</span>
                  ${k}
                </li>
                <li>
                  <span>Body part:</span>
                  ${p(L)}
                </li>
                <li>
                  <span>Target:</span>
                  ${p(T)}
                </li>
              </ul>
            </li>
          `}).join("")}
  `;s.exercises.insertAdjacentHTML("beforeend",t)}function A(e){e.preventDefault(),g=s.searchForm.elements.searchQuery.value.trim().toLowerCase(),n=1,y(!0)}function E(e){if(!s.pagination)return;if(e<=1){s.pagination.innerHTML="";return}let t="";const i=c=>`
    <li>
      <button
        name="Next page"
        aria-label="Next page"
        class="pagination-btn ${c===n?"active":""}"
        data-page="${c}">
        ${c}
      </button>
    </li>
  `;let a=Math.max(1,n-1),r=Math.min(e,n+1);n===1&&(r=Math.min(e,3)),n===e&&(a=Math.max(1,e-2)),a>1&&(t+=i(1),a>2&&e>4&&(t+='<li class="dots">...</li>'));for(let c=a;c<=r;c++)t+=i(c);r<e&&(r<e-1&&e>4&&(t+='<li class="dots">...</li>'),t+=i(e)),s.pagination.innerHTML=t}s.pagination.addEventListener("click",e=>{const t=e.target.closest(".pagination-btn");if(!t)return;const i=Number(t.dataset.page);i!==n&&(n=i,y(!1))});s.exercises.addEventListener("click",e=>{const t=e.target.closest('[data-action="start"]');if(!t)return;const i=l.find(a=>a._id===t.dataset.id);F(i)});function $(){var e;s.exercises.innerHTML=`
    <p class="no-results-paragraph">
      Unfortunately, <span>no results</span> were found.
    </p>
  `,(e=s.loadMoreBtn)==null||e.style.setProperty("display","none"),s.pagination&&(s.pagination.innerHTML="")}function p(e){const t=e.trim();return t[0].toUpperCase()+t.slice(1)}async function J(e){const t=await fetch("https://your-energy.b.goit.study/api/subscription",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:e})});if(t.status===409)throw new Error("EMAIL_EXISTS");if(!t.ok)throw new Error("REQUEST_FAILED");return await t.json()}const o=document.querySelector("input[name=email]"),m=document.querySelector(".footer-send-button"),x="feedback-form-state";function f(e){return/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(e)}function O(){localStorage.setItem(x,JSON.stringify({email:o.value}))}function W(){const e=localStorage.getItem(x);if(!e)return;const{email:t}=JSON.parse(e);o.value=t||"",m.disabled=!f(o.value)}W();o.addEventListener("input",()=>{O(),m.disabled=!f(o.value)});o.addEventListener("change",()=>{f(o.value)||u.info({message:"Please enter a valid email address"})});m.addEventListener("click",async e=>{if(e.preventDefault(),!!f(o.value))try{await J(o.value),u.success({title:"Success",message:"Welcome to energy.flow world!"}),o.value="",m.disabled=!0,localStorage.removeItem(x)}catch(t){t.message==="EMAIL_EXISTS"?u.warning({message:"Email already exists"}):u.error({title:"Error",message:"Something went wrong! Please try again later"})}});
//# sourceMappingURL=index.js.map
