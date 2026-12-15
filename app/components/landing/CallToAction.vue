<script setup lang="ts">
const { data: quickstartSnippet } = await useAsyncData(
  'landing-quickstart-snippet',
  () => queryCollection('docs').path('/_snippets/quickstart').first(),
)
</script>

<template>
  <section id="api" class="band">
    <div class="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <h2 class="h-section">
          One chain describes the whole week
        </h2>
        <p class="lede">
          Attach availability to a model, repeat it weekly, then ask for bookable slots or check a single time range.
        </p>
        <NuxtLink to="/docs/guides/query-check" class="mt-6 inline-flex min-h-11 items-center font-bold text-highlighted underline decoration-[var(--zap)] decoration-4 underline-offset-8">
          See every query method
        </NuxtLink>
      </div>
      <div class="min-w-0">
        <ContentRenderer v-if="quickstartSnippet" :value="quickstartSnippet" />
      </div>
    </div>
  </section>
</template>
