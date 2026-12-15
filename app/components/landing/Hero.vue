<script setup lang="ts">
const { formattedDownloads } = useZapDownloads()
</script>

<template>
  <section id="hero" class="hero">
    <div class="wrap">
      <div class="hero__top">
        <h1>Bookable slots for any Laravel model</h1>
        <div>
          <p class="hero__text">
            Define working hours, block out time and prevent overlaps. Zap works out which slots are still free.
            <ClientOnly>
              <span v-if="formattedDownloads">Installed {{ formattedDownloads }} times from Packagist.</span>
            </ClientOnly>
          </p>
          <div class="hero__actions">
            <NuxtLink to="/docs/getting-started/quick-start" class="btn btn--solid">
              Quick start
            </NuxtLink>
            <a href="#install" class="btn btn--line">Install Zap</a>
          </div>
        </div>
      </div>
      <LandingSlotPlayground />
    </div>
  </section>
</template>
