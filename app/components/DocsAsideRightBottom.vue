<script setup lang="ts">
// Docus' default bottom slot (page links + "Explain with AI"), plus the agency card.
const route = useRoute()

const pageUrl = route.path
const appConfig = useAppConfig()
const { t } = useDocusI18n()
const { isEnabled, isStudioExpanded, open } = useAssistant()

const showExplainWithAi = computed(() => {
  return isEnabled.value && appConfig.assistant?.explainWithAi !== false && !isStudioExpanded.value
})

const explainIcon = computed(() => appConfig.assistant?.icons?.explain || 'i-lucide-brain')
</script>

<template>
  <div class="space-y-6">
    <USeparator type="dashed" />

    <template v-if="appConfig.toc?.bottom?.links?.length">
      <UPageLinks
        :title="appConfig.toc?.bottom?.title || t('docs.links')"
        :links="appConfig.toc?.bottom?.links"
      />
      <USeparator type="dashed" />
    </template>

    <template v-if="showExplainWithAi">
      <UButton
        :icon="explainIcon"
        :label="t('assistant.explainWithAi')"
        size="sm"
        variant="link"
        class="p-0 text-sm"
        color="neutral"
        @click="open(`Explain the page ${pageUrl}`, true)"
      />
      <USeparator type="dashed" />
    </template>

    <AgencyCard />
  </div>
</template>
