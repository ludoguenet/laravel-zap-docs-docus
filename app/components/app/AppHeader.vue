<script setup lang="ts">
import { computed } from 'vue'

const appConfig = useAppConfig()
const site = useSiteConfig()

const githubUrl = computed(() => {
  const repo = appConfig.docus?.github?.repo

  if (repo && typeof repo === 'string') {
    return `https://github.com/${repo}`
  }

  return 'https://github.com/ludoguenet/laravel-zap'
})

const colorMode = useColorMode()

const toggleColorMode = () => {
  // Cycle through: system → light → dark → system
  if (colorMode.preference === 'system') {
    colorMode.preference = 'light'
  } else if (colorMode.preference === 'light') {
    colorMode.preference = 'dark'
  } else {
    colorMode.preference = 'system'
  }
}

const colorModeIcon = computed(() => {
  if (colorMode.preference === 'system') {
    return 'i-lucide-monitor'
  } else if (colorMode.preference === 'light') {
    return 'i-lucide-sun'
  } else {
    return 'i-lucide-moon'
  }
})

const { formattedDownloads, isLoading } = useZapDownloads()

const socialLinks = [
  { label: 'Bluesky', icon: 'i-simple-icons-bluesky', to: 'https://bsky.app/profile/laraveljutsu.bsky.social' },
  { label: 'LinkedIn', icon: 'i-simple-icons-linkedin', to: 'https://www.linkedin.com/in/ludoguenet' },
  { label: 'YouTube', icon: 'i-simple-icons-youtube', to: 'https://www.youtube.com/@ludovicguenet' },
]
</script>

<template>
  <UHeader
    :ui="{ center: 'flex-1' }"
    to="/"
    :title="appConfig.header?.title || site.name"
  >
    <AppHeaderCenter />

    <template #title>
      <AppHeaderLogo />
    </template>

    <template #right>
      <div class="inline-flex items-center gap-1">
        <UButton
          to="/docs/getting-started/introduction"
          color="neutral"
          variant="ghost"
          class="hidden font-semibold lg:inline-flex"
        >
          Docs
        </UButton>
        <UButton
          to="/docs/guides/schedule-patterns"
          color="neutral"
          variant="ghost"
          class="hidden font-semibold lg:inline-flex"
        >
          Patterns
        </UButton>

        <span
          v-if="!isLoading && formattedDownloads"
          class="hidden lg:inline-flex items-center gap-2 px-2 text-sm tabular-nums text-muted"
          :title="`${formattedDownloads} Packagist downloads`"
        >
          <UIcon name="i-lucide-download" class="size-4" />
          {{ formattedDownloads }}
        </span>

        <UButton
          :to="githubUrl"
          target="_blank"
          rel="noopener"
          color="neutral"
          variant="ghost"
          class="inline-flex items-center gap-2"
          aria-label="GitHub"
        >
          <UIcon name="i-simple-icons-github" class="w-4 h-4" />
        </UButton>

        <!-- Hidden on mobile/tablet, shown on desktop -->
        <UButton
          v-for="social in socialLinks"
          :key="social.label"
          :to="social.to"
          target="_blank"
          rel="noopener"
          color="neutral"
          variant="ghost"
          class="hidden lg:inline-flex items-center gap-2"
          :aria-label="social.label"
        >
          <UIcon :name="social.icon" class="w-4 h-4" />
        </UButton>

        <UButton
          color="neutral"
          variant="ghost"
          class="inline-flex items-center justify-center"
          :aria-label="`Color mode: ${colorMode.preference}`"
          @click="toggleColorMode"
        >
          <UIcon
            :name="colorModeIcon"
            class="w-4 h-4"
          />
        </UButton>
      </div>
    </template>

    <template #body>
      <AppHeaderBody />
    </template>
  </UHeader>
</template>
