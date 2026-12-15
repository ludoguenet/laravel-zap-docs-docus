<script setup lang="ts">
const columns = [
  {
    title: 'Learn',
    links: [
      { label: 'Docs', to: '/docs/getting-started/introduction' },
      { label: 'Quick start', to: '/docs/getting-started/quick-start' },
      { label: 'Guides', to: '/docs/guides/schedule-patterns' },
      { label: 'API', to: '/docs/guides/query-check' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Issues', href: 'https://github.com/ludoguenet/laravel-zap/issues' },
      { label: 'Contact', href: 'mailto:ludo@epekta.com' },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'GitHub', href: 'https://github.com/ludoguenet/laravel-zap' },
      { label: 'Bluesky', href: 'https://bsky.app/profile/laraveljutsu.bsky.social' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ludoguenet' },
      { label: 'YouTube', href: 'https://www.youtube.com/@ludovicguenet' },
    ],
  },
]
</script>

<template>
  <footer class="py-16">
    <div class="wrap">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div class="max-w-sm">
          <AppHeaderLogo />
          <p class="mt-4 text-sm leading-relaxed text-muted">
            Schedules, availability and bookable slots for Laravel. Open source and actively maintained.
          </p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div v-for="column in columns" :key="column.title">
            <h3 class="text-sm font-semibold text-highlighted">
              {{ column.title }}
            </h3>
            <ul class="mt-4 space-y-3">
              <li v-for="link in column.links" :key="link.label">
                <NuxtLink
                  v-if="link.to"
                  :to="link.to"
                  class="footer-link text-sm"
                >
                  {{ link.label }}
                </NuxtLink>
                <a
                  v-else
                  :href="link.href"
                  :target="link.href?.startsWith('http') ? '_blank' : undefined"
                  rel="noopener"
                  class="footer-link text-sm"
                >
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-default flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-muted">
          © {{ new Date().getFullYear() }} Laravel Zap
        </p>
        <p class="text-sm text-muted">
          Need a booking app built?
          <a
            href="https://goblin-studio.com"
            target="_blank"
            rel="noopener"
            class="font-semibold text-highlighted underline decoration-[var(--ui-border-accented)] underline-offset-4 hover:decoration-current"
          >Goblin Studio</a>, French agency
        </p>
      </div>
    </div>
  </footer>
</template>
