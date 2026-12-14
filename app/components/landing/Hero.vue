<script setup lang="ts">
const { formattedDownloads } = useZapDownloads()
</script>

<template>
  <UPageHero
    id="hero"
    class="landing-hero"
    :ui="{
      container: 'max-w-6xl pt-12 md:pt-20 lg:pt-20 pb-12 md:pb-16 lg:pb-16 gap-12',
      title: 'landing-hero__title max-w-3xl mx-auto',
      description: 'landing-hero__subtitle mx-auto mt-6',
    }"
  >
    <template #headline>
      <span class="landing-eyebrow">Open source package for Laravel</span>
    </template>

    <template #title>
      Bookable slots for any Laravel model
    </template>

    <template #description>
      Define working hours, block out time, prevent overlaps and ask Zap which slots are still free, without writing the time logic yourself.
    </template>

    <template #links>
      <div class="flex flex-col items-center gap-4">
        <div class="flex flex-wrap items-center justify-center gap-3">
          <UButton to="#install" color="neutral" variant="solid" size="xl">
            Get started
          </UButton>
          <UButton to="/docs/getting-started/introduction" color="neutral" variant="outline" size="xl">
            Read the docs
          </UButton>
        </div>
        <p v-if="formattedDownloads" class="text-xs font-mono tabular-nums theme-text-muted">
          {{ formattedDownloads }} installs on Packagist
        </p>
      </div>
    </template>

    <div class="stage">
      <div class="grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-start">
        <LandingCalendarPreview />
        <LandingSlotPicker class="hidden md:block" />
      </div>
    </div>
  </UPageHero>
</template>
