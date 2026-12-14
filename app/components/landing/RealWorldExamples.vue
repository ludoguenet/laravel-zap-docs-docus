<script setup lang="ts">
const examples = [
  {
    label: 'Doctor appointments',
    icon: 'i-lucide-stethoscope',
    title: 'Practitioner calendars',
    description: 'Keep practitioner calendars accurate and show patients only the slots they can actually book.',
    to: '/docs/guides/real-world-examples#doctor-appointment-system',
  },
  {
    label: 'Meeting rooms',
    icon: 'i-lucide-door-open',
    title: 'Shared rooms without collisions',
    description: 'Coordinate shared spaces and stop two teams from booking the same room at the same time.',
    to: '/docs/guides/real-world-examples#meeting-room-booking',
  },
  {
    label: 'Shift management',
    icon: 'i-lucide-users',
    title: 'Shift coverage at a glance',
    description: 'Plan rotations and time off once, then check who is available for any period.',
    to: '/docs/guides/real-world-examples#employee-shift-management',
  },
]
</script>

<template>
  <UPageSection
    id="examples"
    class="landing-section landing-section--divider"
    :ui="{
      container: 'max-w-6xl py-0 sm:py-0 lg:py-0',
      header: 'max-w-2xl',
      headline: 'justify-start',
      title: 'text-left font-medium',
      description: 'text-left',
    }"
  >
    <template #headline>
      <span class="landing-eyebrow">Use cases</span>
    </template>

    <template #title>
      One scheduling engine for clinics, rooms and shifts
    </template>

    <template #description>
      The same models and rules cover healthcare, shared spaces and team planning.
    </template>

    <template #body>
      <UPageGrid>
        <UPageCard
          v-for="example in examples"
          :key="example.title"
          variant="outline"
          :to="example.to"
          :title="example.title"
          :description="example.description"
          :ui="{ title: 'font-medium' }"
        >
          <template #leading>
            <div class="flex items-center gap-3">
              <span class="icon-chip">
                <UIcon :name="example.icon" class="size-[18px]" />
              </span>
              <span class="label-secondary">{{ example.label }}</span>
            </div>
          </template>
        </UPageCard>
      </UPageGrid>
    </template>
  </UPageSection>
</template>
