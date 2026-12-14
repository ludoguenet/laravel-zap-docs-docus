<script setup lang="ts">
const { data: installSnippet } = await useAsyncData('landing-install-snippet', () =>
  queryCollection('docs').path('/_snippets/install').first()
)

const steps = [
  { title: 'Publish the migrations', command: 'php artisan vendor:publish --tag="zap-migrations"' },
  { title: 'Run them', command: 'php artisan migrate' },
  { title: 'Add the trait to a model', command: 'use HasSchedules;' },
]
</script>

<template>
  <UPageSection
    id="install"
    class="landing-section"
    :ui="{
      container: 'max-w-6xl py-0 sm:py-0 lg:py-0',
      header: 'max-w-2xl',
      headline: 'justify-start',
      title: 'text-left font-medium',
      description: 'text-left',
    }"
  >
    <template #headline>
      <span class="landing-eyebrow">Installation</span>
    </template>

    <template #title>
      From composer require to a bookable model in three steps
    </template>

    <template #description>
      Zap adds scheduling to the models you already have, so nothing in your app needs to be restructured.
    </template>

    <template #body>
      <div class="grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start">
        <ol class="step-list space-y-8">
          <li v-for="(step, index) in steps" :key="step.title" class="flex items-start gap-4">
            <span class="step-number">{{ index + 1 }}</span>
            <div class="pt-1">
              <p class="text-sm font-medium theme-text">
                {{ step.title }}
              </p>
              <p class="mt-2 text-xs theme-text-muted font-mono break-all">
                {{ step.command }}
              </p>
            </div>
          </li>
        </ol>

        <div>
          <ContentRenderer
            v-if="installSnippet"
            :value="installSnippet"
          />
        </div>
      </div>
    </template>
  </UPageSection>
</template>
