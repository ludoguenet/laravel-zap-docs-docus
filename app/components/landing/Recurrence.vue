<script setup lang="ts">
const rules = [
  { name: 'Every weekday', code: 'weekDays([...], \'09:00\', \'17:00\')', props: { rule: 'weekly', weekdays: '1,2,3,4,5' }, to: 'daily-weekly' },
  { name: 'Odd weeks only', code: 'weeklyOdd([\'monday\', \'friday\'])', props: { rule: 'weeklyOdd', weekdays: '1,5' }, to: 'weekly-odd-even' },
  { name: 'Every three weeks', code: 'everyThreeWeeks([\'tuesday\'])', props: { rule: 'everyWeeks', weekdays: '2', every: 3, anchor: '2025-01-07' }, to: 'dynamic-weekly' },
  { name: 'The 1st and 15th', code: 'monthly([\'days_of_month\' => …])', props: { rule: 'monthly', daysOfMonth: '1,15' }, to: 'monthly-quarterly' },
  { name: 'Last Monday of the month', code: 'lastMondayOfMonth()', props: { rule: 'ordinal', weekdays: '1', ordinal: 5 }, to: 'ordinal-weekday' },
] as const

const index = ref(0)
const current = computed(() => rules[index.value]!)
</script>

<template>
  <section id="features" class="band">
    <div class="wrap">
      <h2 class="h-section max-w-3xl">
        If you can say when it repeats, there is a method for it
      </h2>
      <p class="lede">
        Pick a rule to see the days it lands on.
      </p>

      <div class="rules">
        <div class="rules__list">
          <button
            v-for="(rule, i) in rules"
            :key="rule.name"
            type="button"
            class="rule"
            :aria-pressed="i === index"
            @click="index = i"
          >
            <b>{{ rule.name }}</b>
            <code>{{ rule.code }}</code>
          </button>
        </div>
        <div>
          <PatternCalendar v-bind="current.props" bare />
          <NuxtLink :to="`/docs/guides/schedule-patterns/${current.to}`" class="mt-8 inline-flex min-h-11 items-center gap-2 font-bold text-highlighted underline decoration-[var(--zap)] decoration-4 underline-offset-8">
            Read how “{{ current.name.toLowerCase() }}” works
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
