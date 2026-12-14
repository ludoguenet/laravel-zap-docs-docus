<script setup lang="ts">
// March 2026, weeks start on Monday. March 1 is a Sunday.
const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const leading = 6
const days = Array.from({ length: 31 }, (_, i) => i + 1)
const isWeekend = (day: number) => [0, 6].includes(new Date(2026, 2, day).getDay())

const selectedDay = 16
const slots = ['11:30', '13:00', '13:30', '14:00', '15:30', '16:00']
const selectedSlot = '11:30'
</script>

<template>
  <div class="picker" aria-hidden="true">
    <div class="picker__section">
      <div class="flex items-baseline justify-between">
        <p class="text-sm font-medium theme-text">
          March 2026
        </p>
        <p class="time text-xs theme-text-muted">
          30 min
        </p>
      </div>

      <div class="picker__month mt-4">
        <span v-for="(day, i) in weekdays" :key="`w${i}`" class="picker__weekday">{{ day }}</span>
        <span v-for="n in leading" :key="`b${n}`" />
        <span
          v-for="day in days"
          :key="day"
          class="picker__day time"
          :class="{
            'picker__day--off': isWeekend(day) || day < 9,
            'picker__day--selected': day === selectedDay,
          }"
        >{{ day }}</span>
      </div>
    </div>

    <div class="picker__section">
      <p class="time text-xs theme-text-muted">
        getBookableSlots('2026-03-16', 30)
      </p>
      <div class="mt-4 grid grid-cols-3 gap-2">
        <span
          v-for="slot in slots"
          :key="slot"
          class="picker__slot time"
          :class="{ 'picker__slot--selected': slot === selectedSlot }"
        >{{ slot }}</span>
      </div>
      <span class="picker__cta">
        Book 11:30 with Dr. Williams
      </span>
    </div>
  </div>
</template>
