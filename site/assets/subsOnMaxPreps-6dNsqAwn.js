import"./modulepreload-polyfill-B5Qt9EMX.js";const u="https://asset.maxpreps.io/includes/react/video_player_paywall.png",s={page:"schedule",selectedPlan:null,accountEmail:"",subscribed:!1},b=[{date:"Date TBA",time:"TBA",location:"vs",opponent:"TBA Opponent**",result:"",watch:""},{date:"8/29",time:"7:30pm",location:"vs",opponent:"Lakeland",result:"W 10-6",watch:"Watch Replay"},{date:"9/6",time:"2:00pm",location:"vs",opponent:"Junipero Serra",result:"W 26-0",watch:"Watch Replay"},{date:"9/12",time:"7:00pm",location:"vs",opponent:"Saint Francis",result:"W 40-0",watch:"Watch Replay"},{date:"9/19",time:"7:00pm",location:"vs",opponent:"Grant",result:"W 47-20",watch:"Watch Replay"},{date:"9/26",time:"7:00pm",location:"vs",opponent:"St. Mary's",result:"W 36-7",watch:"Watch Replay"},{date:"10/3",time:"7:15pm",location:"vs",opponent:"Cathedral Catholic",result:"W 35-14",watch:"Watch Replay"},{date:"10/17",time:"7:15pm",location:"@",opponent:"Amador Valley*",result:"W 56-13",watch:"Watch Replay"},{date:"10/24",time:"7:15pm",location:"@",opponent:"San Ramon Valley*",result:"W 56-7",watch:"Watch Replay"},{date:"10/30",time:"7:15pm",location:"vs",opponent:"California*",result:"W 52-14",watch:"Watch Replay"},{date:"11/7",time:"7:00pm",location:"vs",opponent:"Clayton Valley Charter",result:"W 47-15",watch:"Watch Replay"},{date:"11/14",time:"7:00pm",location:"vs",opponent:"San Ramon Valley**",result:"W 42-0",watch:"Watch Replay"},{date:"11/21",time:"7:00pm",location:"vs",opponent:"Pittsburg**",result:"W 24-17",watch:"Watch Replay"},{date:"12/13",time:"8:00pm",location:"vs",opponent:"Santa Margarita**",result:"L 47-13",watch:"Watch Replay"}],n=[{id:"annual",title:"Annual Plan",price:"$6.67",renewal:"$79.99",billing:"$79.99/yr billed annually",badge:"Save 33%"},{id:"monthly",title:"Monthly Plan",price:"$9.99",renewal:"$9.99",billing:"Billed monthly"}],c=document.querySelector("#app");function m(){return`
    <div class="mp-logo" aria-label="MaxPreps">
      <span class="mp-logo__mark">MP</span>
      <span class="mp-logo__word">MaxPreps</span>
    </div>
  `}function l(a,t={}){Object.assign(s,t,{page:a}),p(),window.scrollTo({top:0,behavior:"smooth"})}function e(a="full"){return`
    <header class="sitebar sitebar--${a}">
      <button class="brand-button" type="button" data-route="schedule">
        ${m()}
      </button>
      ${a==="full"?`
            <nav class="sitebar__nav" aria-label="Primary">
              <span>Teams</span>
              <span>Scores</span>
              <span>Video</span>
              <span>Rankings</span>
              <span>More</span>
            </nav>
            <button class="ghost-button" type="button" data-route="watch">Sign In</button>
          `:'<button class="ghost-button" type="button" data-route="schedule">Back to schedule</button>'}
    </header>
  `}function r(){return`
    ${e()}
    <main class="schedule-page">
      <section class="team-hero" aria-label="De La Salle Spartans football">
        <div class="team-hero__media"></div>
        <div class="team-hero__content">
          <div class="team-badge">DLS</div>
          <div>
            <p class="eyebrow">Concord, CA</p>
            <h1>De La Salle Spartans Football</h1>
            <p class="team-subtitle">Varsity Boys Football 25-26</p>
            <div class="team-tabs" aria-label="Team navigation">
              <span>Home</span>
              <span class="is-active">Schedule</span>
              <span>Roster</span>
              <span>Videos</span>
              <span>Stats</span>
            </div>
          </div>
        </div>
      </section>

      <section class="content-grid">
        <article class="card schedule-card">
          <header class="card-header">
            <div>
              <p class="eyebrow">2025-26</p>
              <h2>De La Salle Football Schedule</h2>
            </div>
            <button class="outline-button" type="button">Print</button>
          </header>

          <div class="record-grid" aria-label="Team record">
            <div><strong>12-1</strong><span>Overall</span></div>
            <div><strong>3-0</strong><span>League</span></div>
            <div><strong>9-0</strong><span>Home</span></div>
            <div><strong>484</strong><span>PF</span></div>
            <div><strong>160</strong><span>PA</span></div>
            <div><strong>1L</strong><span>Streak</span></div>
          </div>

          <div class="schedule-table" role="table" aria-label="Football schedule">
            <div class="schedule-row schedule-row--head" role="row">
              <span>Date/Time</span>
              <span>Opponent</span>
              <span>Result</span>
              <span>Watch</span>
              <span>Game Info</span>
            </div>
            ${b.map((a,t)=>`
                  <div class="schedule-row${a.watch?" has-replay":""}" role="row">
                    <span class="date-cell"><b>${a.date}</b><small>${a.time}</small></span>
                    <span><small>${a.location}</small> ${a.opponent}</span>
                    <span class="${a.result.startsWith("W")?"win":a.result.startsWith("L")?"loss":""}">${a.result}</span>
                    <span>
                      ${a.watch?`<button class="link-button" type="button" data-route="watch" data-game="${t}">${a.watch}</button>`:""}
                    </span>
                    <span><button class="text-button" type="button">Box Score</button></span>
                  </div>
                `).join("")}
          </div>

          <p class="footnote">Schedule last updated on Dec 14, 2025 @ 10:50am (GMT)</p>
        </article>

        <aside class="rail">
          <div class="card mini-card">
            <p class="eyebrow">MaxPreps</p>
            <h3>Team Links</h3>
            <a href="#">Football Home</a>
            <a href="#">Roster</a>
            <a href="#">Videos</a>
            <a href="#">Standings</a>
          </div>
          <div class="card mini-card">
            <p class="eyebrow">Contribute</p>
            <h3>Help the team</h3>
            <button class="outline-button" type="button">Submit schedule</button>
            <button class="outline-button" type="button">Add team photo</button>
          </div>
        </aside>
      </section>
    </main>
  `}function h({subscribed:a=!1}={}){return`
    ${e("minimal")}
    <main class="subscription-layout">
      <section class="watch-shell" aria-label="Contest watch page">
        <div class="contest-heading">
          <p class="eyebrow">Football Replay</p>
          <h1>De La Salle vs Lakeland</h1>
          <p>Fri, Aug 29, 2025 at De La Salle High School</p>
        </div>
        ${a?S():`
              <div class="paywall" data-testid="contest-watch-paywall">
                <img class="paywall__bg" src="${u}" alt="" />
                <div class="paywall__shade"></div>
                <div class="paywall__content">
                  <div class="network-logo">
                    <span>MaxPreps</span>
                    <b>NFHS Network</b>
                  </div>
                  <div class="paywall__copy">
                    <h2>Subscribe to Watch</h2>
                    <p>Stream games from the NFHS Network on MaxPreps.</p>
                  </div>
                  <div class="paywall__actions">
                    <button class="primary-button" type="button" data-route="signup">Watch Replay</button>
                    <button class="secondary-button" type="button">Sign In</button>
                  </div>
                </div>
              </div>
            `}
      </section>
    </main>
  `}function v(){return`
    ${e("minimal")}
    <main class="auth-layout">
      <section class="modal-card auth-card" aria-label="Create account">
        <div class="modal-header">
          <h1>Create Account</h1>
          <button class="close-button" type="button" data-route="watch" aria-label="Close">x</button>
        </div>
        <div class="auth-body">
          <p class="screen-copy">Create a MaxPreps account to continue watching NFHS Network games live and on-demand.</p>
          <label>
            First name
            <input value="Brian" autocomplete="given-name" />
          </label>
          <label>
            Last name
            <input value="Eckmann" autocomplete="family-name" />
          </label>
          <label>
            Email
            <input id="accountEmail" value="${s.accountEmail||"fan@example.com"}" autocomplete="email" />
          </label>
          <label>
            Password
            <input value="prototype" type="password" autocomplete="new-password" />
          </label>
          <p class="legal-copy">By creating an account, you agree to the MaxPreps Terms of Use and Privacy Policy.</p>
          <button class="primary-button full" type="button" data-action="create-account">Create Account</button>
          <button class="text-button centered" type="button">Already have an account? Sign In</button>
        </div>
      </section>
    </main>
  `}function y(){return`
    ${e("minimal")}
    <main class="auth-layout">
      <section class="modal-card consent-card" aria-label="Watch NFHS Network on MaxPreps">
        <div class="modal-header">
          <h1>Watch NFHS Network on MaxPreps</h1>
          <button class="close-button" type="button" data-route="watch" aria-label="Close">x</button>
        </div>
        <div class="consent-grid">
          <div class="consent-icon">MP</div>
          <div>
            <h2>Connect your MaxPreps account</h2>
            <p>MaxPreps will securely share your account details with NFHS Network to check subscription eligibility and complete checkout.</p>
            <p class="legal-copy">By continuing, you authorize MaxPreps and NFHS Network to use this information for subscription access, billing, and account support.</p>
          </div>
        </div>
        <div class="modal-actions">
          <button class="secondary-button" type="button" data-route="watch">No Thanks</button>
          <button class="primary-button" type="button" data-route="plans">I Agree & Continue</button>
        </div>
      </section>
    </main>
  `}function g(){return`
    ${e("minimal")}
    <main class="subscribe-page">
      <section class="subscribe-shell subscribe-shell-planSelection">
        <header class="card-header subscribe-header">
          <h1>Choose Your Plan</h1>
        </header>
        <div class="panel-body">
          <div class="subscribe-branding">
            <div class="network-logo network-logo--light">
              <span>MaxPreps</span>
              <b>NFHS Network</b>
            </div>
            <p class="intro">Watch NFHS Network games, live and on-demand.</p>
          </div>
          <section class="plans" aria-label="Subscription plans">
            ${n.map(a=>`
                  <article class="plan-card">
                    <div class="plan-content">
                      <div class="plan-heading">
                        <h2>${a.title}</h2>
                        ${a.badge?`<div class="badge"><span>${a.badge}</span></div>`:""}
                      </div>
                      <div class="plan-pricing">
                        <p class="plan-price">${a.price} / mo</p>
                        <p class="plan-billing">${a.billing}</p>
                      </div>
                    </div>
                    <button class="primary-button full" type="button" data-plan="${a.id}">Select ${a.title}</button>
                  </article>
                `).join("")}
          </section>
          <section class="features" aria-label="All plans include">
            <h2>All Plans Include:</h2>
            <ul>
              <li>Live and on-demand NFHS Network games on MaxPreps</li>
              <li>Replay access after the final whistle</li>
              <li>Coverage across participating schools and events</li>
            </ul>
          </section>
        </div>
      </section>
    </main>
  `}function w(){const a=n.find(t=>t.id===s.selectedPlan)||n[0];return`
    ${e("minimal")}
    <main class="subscribe-page">
      <section class="subscribe-shell subscribe-shell-payment">
        <div class="payment-grid">
          <article class="card payment-form">
            <header class="card-header">
              <h1>Payment</h1>
            </header>
            <div class="form-grid">
              <label>
                Name on card
                <input value="Brian Eckmann" />
              </label>
              <label>
                Card number
                <input value="4242 4242 4242 4242" inputmode="numeric" />
              </label>
              <div class="inline-fields">
                <label>
                  Expiration
                  <input value="12 / 30" />
                </label>
                <label>
                  CVC
                  <input value="123" />
                </label>
              </div>
              <label>
                ZIP
                <input value="80202" />
              </label>
              <p class="legal-copy">Your subscription renews automatically. You can cancel before your renewal date from your MaxPreps account.</p>
              <button class="primary-button full" type="button" data-route="confirmation">Pay ${a.renewal}</button>
            </div>
          </article>

          <aside class="card order-summary">
            <h2>Order Summary</h2>
            <div class="summary-row"><span>Plan</span><strong>${a.title}</strong></div>
            <div class="summary-row"><span>Subtotal</span><strong>${a.renewal}</strong></div>
            <div class="summary-row"><span>Tax</span><strong>$0.00</strong></div>
            <div class="summary-row summary-row--total"><span>Total due today</span><strong>${a.renewal}</strong></div>
            <p class="screen-copy">${a.billing}. NFHS Network access starts immediately after payment.</p>
          </aside>
        </div>
      </section>
    </main>
  `}function f(){const a=n.find(t=>t.id===s.selectedPlan)||n[0];return`
    ${e("minimal")}
    <main class="subscribe-page">
      <section class="confirmation-step">
        <article class="card confirmation-card">
          <div class="confirmation-status">
            <div class="confirmation-icon">✓</div>
            <h1>Payment Successful</h1>
          </div>
          <div class="confirmation-body">
            <p>Continue to watch Lakeland vs De La Salle on MaxPreps</p>
            <button class="primary-button" type="button" data-action="watch-now">Watch Now</button>
          </div>
          <div class="summary-card">
            <h2>Order Summary</h2>
            <p><span>Plan:</span> ${a.title}</p>
            <p><span>Order ID:</span> MPI-SUB-2026-0001</p>
            <p><span>Starts:</span> June 5, 2026</p>
            <p><span>Next bill:</span> ${a.id==="annual"?"June 5, 2027":"July 5, 2026"}</p>
          </div>
          <p class="confirmation-note">You will automatically be billed to your payment method on file if you do not cancel before your renewal date. Keep an eye out for the confirmation email regarding this transaction for your records.</p>
        </article>
      </section>
    </main>
  `}function S(){return`
    <div class="video-player" aria-label="Replay video playing">
      <div class="video-frame">
        <div class="scorebug">
          <span>LAK</span><strong>6</strong>
          <span>DLS</span><strong>10</strong>
          <em>Q4 02:18</em>
        </div>
        <div class="field-motion">
          <span class="yard yard-1"></span>
          <span class="yard yard-2"></span>
          <span class="yard yard-3"></span>
          <span class="player player--red"></span>
          <span class="player player--white"></span>
          <span class="player player--gold"></span>
          <span class="ball"></span>
        </div>
        <div class="play-badge">Playing replay</div>
      </div>
      <div class="controls">
        <button class="control-button" type="button" aria-label="Pause">❚❚</button>
        <div class="timeline"><span></span></div>
        <span>12:42 / 1:48:10</span>
        <button class="control-button" type="button" aria-label="Fullscreen">□</button>
      </div>
    </div>
  `}function p(){if(!c)return;const a={schedule:r,watch:()=>h({subscribed:s.subscribed}),signup:v,consent:y,plans:g,payment:w,confirmation:f};c.innerHTML=(a[s.page]||r)()}document.addEventListener("click",a=>{const t=a.target.closest("[data-route]"),o=a.target.closest("[data-plan]"),i=a.target.closest("[data-action]");if(t){l(t.dataset.route);return}if(o){l("payment",{selectedPlan:o.dataset.plan});return}if(i?.dataset.action==="create-account"){const d=document.querySelector("#accountEmail")?.value||"";l("consent",{accountEmail:d});return}i?.dataset.action==="watch-now"&&l("watch",{subscribed:!0})});p();
