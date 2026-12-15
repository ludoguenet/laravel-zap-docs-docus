<script setup lang="ts">
const steps = [
  { title: 'Require the package', code: 'composer require laraveljutsu/zap' },
  { title: 'Publish and run the migrations', code: 'php artisan vendor:publish \\\n    --tag=zap-migrations\nphp artisan migrate' },
  { title: 'Add the trait to a model', code: 'use Zap\\Models\\Concerns\\HasSchedules;\n\nclass Doctor extends Model\n{\n    use HasSchedules;\n}' },
]

const copied = ref(-1)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy(index: number) {
  try {
    await navigator.clipboard.writeText(steps[index]!.code)
  } catch {
    return
  }
  copied.value = index
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = -1), 2000)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section id="install" class="band band--ink scroll-mt-16">
    <div class="wrap">
      <h2 class="h-section max-w-3xl">
        Bookable in three steps
      </h2>
      <p class="lede">
        Zap adds schedules to the models you already have. It needs PHP 8.5 and Laravel 12 or newer.
      </p>
      <ol class="steps-list">
        <li v-for="(step, i) in steps" :key="step.title" class="step">
          <h3>{{ step.title }}</h3>
          <pre class="code" tabindex="0">{{ step.code }}</pre>
          <button type="button" class="copy" :aria-label="`Copy: ${step.title}`" @click="copy(i)">
            <UIcon :name="copied === i ? 'i-lucide-check' : 'i-lucide-copy'" class="size-4" />
            <span aria-live="polite">{{ copied === i ? 'Copied' : 'Copy' }}</span>
          </button>
        </li>
      </ol>
    </div>
  </section>
</template>
