<script setup lang="ts">
import { occursOn, type Rule } from '../utils/schedule'

// Props are strings or numbers so the component can be used from markdown:
// ::pattern-calendar{rule="weekly" weekdays="1,3,5" caption="…"}
const props = withDefaults(defineProps<{
  rule: Rule
  weekdays?: string
  every?: number | string
  daysOfMonth?: string
  startMonth?: number | string
  ordinal?: number | string
  anchor?: string
  from?: string // Y-m of the first month shown
  months?: number | string
  caption?: string
  bare?: boolean
}>(), { from: '2025-01', months: 3 })

const list = (value?: string) => (value ? String(value).split(',').map(Number) : [])
const optional = (value?: number | string) => (value === undefined ? undefined : Number(value))

const calendar = computed(() => {
  const [year = 2025, month = 1] = props.from.split('-').map(Number)
  const options = {
    rule: props.rule,
    weekdays: list(props.weekdays),
    every: optional(props.every),
    daysOfMonth: list(props.daysOfMonth),
    startMonth: optional(props.startMonth),
    ordinal: optional(props.ordinal),
    anchor: props.anchor,
  }

  return Array.from({ length: Number(props.months) }, (_, i) => {
    const first = new Date(Date.UTC(year, month - 1 + i, 1))
    const count = new Date(Date.UTC(year, month + i, 0)).getUTCDate()
    const days = Array.from({ length: count }, (_, d) => ({
      day: d + 1,
      on: occursOn(new Date(Date.UTC(year, month - 1 + i, d + 1)), options),
    }))
    return {
      label: first.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
      blanks: (first.getUTCDay() + 6) % 7,
      days,
      active: days.filter(d => d.on).map(d => d.day),
    }
  })
})
</script>

<template>
  <figure class="pattern not-prose" :class="{ 'prose-pattern': !bare }">
    <div class="pattern__months">
      <div v-for="m in calendar" :key="m.label">
        <p class="pattern__month">
          {{ m.label }}
        </p>
        <p class="sr-only">
          {{ m.active.length ? `Runs on ${m.active.join(', ')}` : 'No occurrence' }}
        </p>
        <div class="pattern__grid" aria-hidden="true">
          <span v-for="(d, i) in ['M', 'T', 'W', 'T', 'F', 'S', 'S']" :key="`h${i}`">{{ d }}</span>
          <span v-for="n in m.blanks" :key="`b${n}`" />
          <span v-for="d in m.days" :key="d.day" :class="{ 'is-on': d.on }">{{ d.day }}</span>
        </div>
      </div>
    </div>
    <figcaption v-if="caption">
      {{ caption }}
    </figcaption>
  </figure>
</template>
