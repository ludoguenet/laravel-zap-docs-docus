<template>
  <UPageSection
    id="cta"
    class="landing-section landing-section--divider"
    :ui="{ container: 'max-w-6xl py-0 sm:py-0 lg:py-0' }"
  >
    <div class="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div class="max-w-xl">
        <h2 class="text-3xl md:text-4xl font-medium tracking-tight theme-text text-balance">
          Add scheduling to your Laravel app
        </h2>
        <p class="mt-4 text-base md:text-lg leading-relaxed theme-text-muted">
          Install Laravel Zap and go from an empty model to bookable slots without building scheduling infrastructure yourself.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-3 shrink-0">
        <UButton to="#install" color="neutral" variant="solid" size="xl" trailing-icon="i-lucide-arrow-right">
          Get started
        </UButton>
        <UButton to="/docs/getting-started/introduction" color="neutral" variant="outline" size="xl">
          Read the docs
        </UButton>
      </div>
    </div>
  </UPageSection>
</template>
