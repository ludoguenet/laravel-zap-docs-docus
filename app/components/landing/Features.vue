<template>
  <section class="band band--quiet">
    <div class="wrap">
      <h2 class="h-section max-w-3xl">
        Keep the time logic out of your controllers
      </h2>

      <div class="facts">
        <article class="fact fact--wide">
          <div class="fact__pic" aria-hidden="true">
            <div class="lane__track">
              <span class="bar bar--appointment" style="left: 12.5%; width: 37.5%">10:00 Anderson</span>
            </div>
            <div class="lane__track">
              <span class="bar bar--rejected" style="left: 31.25%; width: 37.5%">Rejected</span>
            </div>
          </div>
          <div>
            <h3>Double bookings are rejected</h3>
            <p>Appointments and blocked time are exclusive, so a schedule that collides with one is refused before it is saved.</p>
          </div>
        </article>

        <article class="fact fact--zap">
          <UIcon name="i-lucide-skip-forward" class="size-10 text-[var(--ink)]" />
          <div>
            <h3>Jump to the next free slot</h3>
            <p>getNextBookableSlot() searches up to a year ahead.</p>
          </div>
        </article>

        <article class="fact">
          <UIcon name="i-lucide-tags" class="size-10 text-highlighted" />
          <div>
            <h3>Carry your own data</h3>
            <p>Attach a patient ID, a room or a type with withMetadata().</p>
          </div>
        </article>

        <article class="fact fact--wide">
          <div class="fact__pic" aria-hidden="true">
            <div class="lane__track">
              <span class="bar bar--slot" style="left: 0; width: 25%">60 min</span>
              <span class="bar bar--blocked" style="left: 25%; width: 6.25%" />
              <span class="bar bar--slot" style="left: 31.25%; width: 25%">60 min</span>
              <span class="bar bar--blocked" style="left: 56.25%; width: 6.25%" />
              <span class="bar bar--slot" style="left: 62.5%; width: 25%">60 min</span>
            </div>
          </div>
          <div>
            <h3>Leave breathing room between slots</h3>
            <p>Ask for any length and any buffer. The same availability can serve 20-minute check-ups and two-hour sessions.</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
