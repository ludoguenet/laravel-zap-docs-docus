<template>
  <UPageSection
    id="agency"
    class="landing-section !pt-0"
    :ui="{ container: 'max-w-6xl py-0 sm:py-0 lg:py-0' }"
  >
    <div class="flex flex-col gap-6 rounded-2xl border border-default bg-elevated p-8 md:flex-row md:items-center md:justify-between">
      <div class="max-w-xl">
        <p class="landing-eyebrow">
          Need it built for you?
        </p>
        <p class="mt-3 text-xl md:text-2xl font-medium tracking-tight text-highlighted">
          Goblin Studio, a French agency, can design and build your booking platform
        </p>
      </div>
      <UButton
        to="https://goblin-studio.com"
        target="_blank"
        rel="noopener"
        color="neutral"
        variant="outline"
        size="xl"
        trailing-icon="i-lucide-arrow-up-right"
        class="shrink-0 self-start md:self-auto"
      >
        Visit goblin-studio.com
      </UButton>
    </div>
  </UPageSection>
</template>
