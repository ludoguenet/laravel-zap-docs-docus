<script setup lang="ts">
const examples = [
  {
    title: 'Doctor appointments',
    description: 'Patients only see the slots they can actually book.',
    to: '/docs/guides/real-world-examples#doctor-appointment-system',
    bars: [['slot', 0, 12.5], ['appointment', 12.5, 25], ['blocked', 37.5, 12.5], ['slot', 50, 25], ['appointment', 75, 12.5], ['slot', 87.5, 12.5]],
  },
  {
    title: 'Meeting rooms',
    description: 'Two teams can never hold the same room at the same time.',
    to: '/docs/guides/real-world-examples#meeting-room-booking',
    bars: [['appointment', 0, 25], ['slot', 25, 12.5], ['appointment', 37.5, 37.5], ['slot', 75, 25]],
  },
  {
    title: 'Employee shifts',
    description: 'Plan rotations and time off, then check who is available.',
    to: '/docs/guides/real-world-examples#employee-shift-management',
    bars: [['slot', 0, 50], ['blocked', 50, 12.5], ['slot', 62.5, 37.5]],
  },
] as const
</script>

<template>
  <section id="examples" class="band !pt-0">
    <div class="wrap">
      <h2 class="h-section max-w-3xl">
        The same engine runs clinics, rooms and shifts
      </h2>
      <div class="cases">
        <NuxtLink v-for="example in examples" :key="example.title" :to="example.to" class="case">
          <h3>{{ example.title }}</h3>
          <p>{{ example.description }}</p>
          <div class="lane__track" aria-hidden="true">
            <span
              v-for="[kind, left, width] in example.bars"
              :key="left"
              class="bar"
              :class="`bar--${kind}`"
              :style="{ left: `${left}%`, width: `${width}%` }"
            />
          </div>
          <UIcon name="i-lucide-arrow-right" class="hidden size-6 text-highlighted lg:block" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
