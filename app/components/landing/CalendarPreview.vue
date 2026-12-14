<template>
  <figure
    class="dayview w-full text-left"
    aria-label="Day view of a practitioner's schedule built with Laravel Zap"
  >
    <header class="dayview__header">
      <div>
        <p class="dayview__date">
          Dr. Williams
        </p>
        <p class="dayview__meta mt-1">
          Monday, March 16 · Room 2
        </p>
      </div>
      <span class="dayview__meta time">2 booked · 1 open</span>
    </header>

    <div class="dayview__grid">
      <div class="dayview__hours time" aria-hidden="true">
        <div v-for="hour in hours" :key="hour" class="dayview__hour">
          {{ hour }}
        </div>
      </div>

      <div class="dayview__track">
        <div
          v-for="slot in slots"
          :key="slot.from"
          class="slot"
          :class="[`slot--${slot.kind}`, { 'slot--inline': slot.span <= 2 }]"
          :style="{ '--start': slot.start, '--span': slot.span }"
        >
          <p class="slot__title">
            {{ slot.title }}
          </p>
          <p class="slot__meta time">
            {{ slot.from }}–{{ slot.to }}<template v-if="slot.meta">
              · {{ slot.meta }}
            </template>
          </p>
        </div>
      </div>
    </div>

    <footer class="dayview__legend">
      <span class="dayview__key">
        <span class="dayview__swatch" style="background: var(--ui-color-primary-500)" />
        Appointment
      </span>
      <span class="dayview__key">
        <span class="dayview__swatch" style="background: var(--ui-border-accented)" />
        Blocked
      </span>
      <span class="dayview__key">
        <span class="dayview__swatch" style="border: 1px dashed var(--ui-border-accented)" />
        Bookable
      </span>
    </footer>
  </figure>
</template>

<script setup lang="ts">
type Slot = {
  kind: 'appointment' | 'blocked' | 'open'
  title: string
  from: string
  to: string
  start: number // 15-minute rows from 09:00
  span: number // length in 15-minute rows
  meta?: string
}

const hours = ['09:00', '10:00', '11:00', '12:00']

const slots: Slot[] = [
  { kind: 'appointment', title: 'Emma Thompson', from: '09:00', to: '09:45', start: 0, span: 3, meta: 'Cleaning' },
  { kind: 'blocked', title: 'Sterilization', from: '09:45', to: '10:00', start: 3, span: 1 },
  { kind: 'appointment', title: 'James Anderson', from: '10:00', to: '11:30', start: 4, span: 6, meta: 'Root canal' },
  { kind: 'open', title: 'Bookable', from: '11:30', to: '12:00', start: 10, span: 2 },
  { kind: 'blocked', title: 'Lunch break', from: '12:00', to: '13:00', start: 12, span: 4 },
]
</script>
