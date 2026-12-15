<script setup lang="ts">
// [text, token class]: k = keyword/command, s = string/argument, n = class name, c = punctuation
type Token = [text: string, kind?: 'k' | 's' | 'n' | 'c']

const steps: { title: string, tokens: Token[] }[] = [
  {
    title: 'Require the package',
    tokens: [['composer', 'k'], [' require '], ['laraveljutsu/zap', 's']],
  },
  {
    title: 'Publish and run the migrations',
    tokens: [
      ['php', 'k'], [' artisan vendor:publish '], ['\\', 'c'], ['\n    '], ['--tag', 'n'], ['='], ['zap-migrations', 's'],
      ['\n'], ['php', 'k'], [' artisan migrate'],
    ],
  },
  {
    title: 'Add the trait to a model',
    tokens: [
      ['use', 'k'], [' Zap\\Models\\Concerns\\'], ['HasSchedules', 'n'], [';\n\n'],
      ['class', 'k'], [' '], ['Doctor', 'n'], [' '], ['extends', 'k'], [' '], ['Model', 'n'], ['\n{\n    '],
      ['use', 'k'], [' '], ['HasSchedules', 'n'], [';\n}'],
    ],
  },
]

const source = (tokens: Token[]) => tokens.map(([text]) => text).join('')

const copied = ref(-1)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy(index: number) {
  try {
    await navigator.clipboard.writeText(source(steps[index]!.tokens))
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
          <pre class="code" tabindex="0"><span v-for="([text, kind], t) in step.tokens" :key="t" :class="kind">{{ text }}</span></pre>
          <button type="button" class="copy" :aria-label="`Copy: ${step.title}`" @click="copy(i)">
            <UIcon :name="copied === i ? 'i-lucide-check' : 'i-lucide-copy'" class="size-4" />
            <span aria-live="polite">{{ copied === i ? 'Copied' : 'Copy' }}</span>
          </button>
        </li>
      </ol>
    </div>
  </section>
</template>
