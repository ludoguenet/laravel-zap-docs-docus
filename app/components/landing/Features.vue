<template>
  <UPageSection
    id="features"
    class="landing-section landing-section--divider"
    :ui="{
      container: 'max-w-6xl py-0 sm:py-0 lg:py-0',
      header: 'max-w-2xl',
      headline: 'justify-start',
      title: 'text-left font-medium',
      description: 'text-left',
    }"
  >
    <template #headline>
      <span class="landing-eyebrow">Features</span>
    </template>

    <template #title>
      The scheduling rules a booking calendar needs, in one engine
    </template>

    <template #description>
      Keep time logic out of your controllers and let one package answer who is free and when.
    </template>

    <template #body>
      <div class="grid gap-4 md:grid-cols-3">
        <!-- Availability becomes bookable slots -->
        <article class="feature">
          <div class="feature__visual" aria-hidden="true">
            <div class="flex flex-col gap-2 w-full">
              <div class="flex gap-1">
                <span class="fv-bar fv-bar--open" style="flex: 3">09:00–12:00</span>
                <span class="fv-bar fv-bar--blocked" style="flex: 1" />
                <span class="fv-bar fv-bar--open" style="flex: 3">13:00–17:00</span>
              </div>
              <div class="flex gap-1">
                <span v-for="t in ['09:00', '10:00', '11:00', '13:00', '14:00']" :key="t" class="fv-chip time">{{ t }}</span>
              </div>
            </div>
          </div>
          <h3 class="feature__title">
            Availability becomes bookable slots
          </h3>
          <p class="feature__text">
            Combine working hours, blocked periods and existing appointments into the slots your users can actually book.
          </p>
        </article>

        <!-- No double bookings -->
        <article class="feature">
          <div class="feature__visual" aria-hidden="true">
            <div class="relative w-full h-[72px]">
              <span class="fv-bar fv-bar--booked absolute left-0 top-0 w-[62%]">10:00 Anderson</span>
              <span class="fv-bar fv-bar--rejected absolute right-0 top-10 w-[58%]">10:30 rejected · overlap</span>
            </div>
          </div>
          <h3 class="feature__title">
            No double bookings
          </h3>
          <p class="feature__text">
            Set overlap rules once and Zap rejects any schedule that would collide with an existing one.
          </p>
        </article>

        <!-- Slots shaped to your rules -->
        <article class="feature">
          <div class="feature__visual" aria-hidden="true">
            <div class="flex items-center gap-1 w-full">
              <span class="fv-bar fv-bar--booked" style="flex: 4">60 min</span>
              <span class="fv-bar fv-bar--buffer" style="flex: 1">15</span>
              <span class="fv-bar fv-bar--booked" style="flex: 4">60 min</span>
              <span class="fv-bar fv-bar--buffer" style="flex: 1">15</span>
            </div>
          </div>
          <h3 class="feature__title">
            Slots shaped to your rules
          </h3>
          <p class="feature__text">
            Choose durations, buffers and filters to match how the business really schedules.
          </p>
        </article>
      </div>
    </template>
  </UPageSection>
</template>
