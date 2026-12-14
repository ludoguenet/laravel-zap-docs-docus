<script setup lang="ts">
const { data: quickstartSnippet } = await useAsyncData(
  'landing-quickstart-snippet',
  () => queryCollection('docs').path('/_snippets/quickstart').first()
)
</script>

<template>
  <UPageSection
    id="api"
    orientation="horizontal"
    reverse
    class="landing-section landing-section--divider"
    :ui="{
      container: 'max-w-6xl py-0 sm:py-0 lg:py-0',
      headline: 'justify-start',
      title: 'text-left font-medium',
      description: 'text-left',
    }"
  >
    <template #headline>
      <span class="landing-eyebrow">API</span>
    </template>

    <template #title>
      Describe a schedule in one fluent chain
    </template>

    <template #description>
      Attach availability to a model, repeat it weekly, then ask for bookable slots or check a single time range.
    </template>

    <template #body>
      <p class="text-sm md:text-base leading-relaxed theme-text-muted">
        Zap handles periods, recurrence and overlap checks, so your team can spend its time on the booking screens people use.
      </p>
    </template>

    <div>
      <ContentRenderer
        v-if="quickstartSnippet"
        :value="quickstartSnippet"
      />
    </div>
  </UPageSection>
</template>
