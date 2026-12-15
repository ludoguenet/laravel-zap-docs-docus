<script setup lang="ts">
import { bookableSlots, toTime, type Period } from '../../utils/schedule'

const OPEN = 9 * 60
const CLOSE = 17 * 60
const LUNCH: Period = { start: 12 * 60, end: 13 * 60 }

const duration = ref(60)
const buffer = ref(0)
const lunch = ref(true)
const appointments = ref<Period[]>([{ start: 10 * 60, end: 11 * 60 }])

const blocked = computed(() => (lunch.value ? [LUNCH] : []))
const slots = computed(() =>
  bookableSlots([{ start: OPEN, end: CLOSE }], [...blocked.value, ...appointments.value], duration.value, buffer.value),
)
const free = computed(() => slots.value.filter(s => s.available))

const place = (p: Period) => ({
  left: `${((p.start - OPEN) / (CLOSE - OPEN)) * 100}%`,
  width: `${((p.end - p.start) / (CLOSE - OPEN)) * 100}%`,
})

const matching = (slot: Period) => appointments.value.findIndex(a => a.start === slot.start && a.end === slot.end)

function toggle(slot: Period) {
  const index = matching(slot)
  if (index >= 0) appointments.value.splice(index, 1)
  else appointments.value.push({ start: slot.start, end: slot.end })
}

const hours = [9, 11, 13, 15, 17]
</script>

<template>
  <div class="play">
    <div class="play__main">
      <div class="play__head">
        <div>
          <p class="play__who">
            Dr. Williams
          </p>
          <p class="play__date">
            Wednesday, January 15, 2025
          </p>
        </div>
        <div class="play__controls">
          <fieldset class="seg">
            <legend>Slot length</legend>
            <div class="seg__row">
              <label v-for="d in [30, 45, 60]" :key="d">
                <input v-model="duration" type="radio" name="zap-duration" :value="d">
                <span>{{ d }} min</span>
              </label>
            </div>
          </fieldset>
          <fieldset class="seg">
            <legend>Buffer</legend>
            <div class="seg__row">
              <label v-for="b in [0, 10, 15]" :key="b">
                <input v-model="buffer" type="radio" name="zap-buffer" :value="b">
                <span>{{ b || 'None' }}</span>
              </label>
            </div>
          </fieldset>
          <fieldset class="seg">
            <legend>Lunch break</legend>
            <div class="seg__row">
              <label><input v-model="lunch" type="radio" name="zap-lunch" :value="true"><span>Blocked</span></label>
              <label><input v-model="lunch" type="radio" name="zap-lunch" :value="false"><span>Open</span></label>
            </div>
          </fieldset>
        </div>
      </div>

      <div class="lanes" aria-hidden="true">
        <div class="lane">
          <div class="lane__axis time">
            <span v-for="h in hours" :key="h" :style="{ left: `${((h * 60 - OPEN) / (CLOSE - OPEN)) * 100}%` }">{{ h }}:00</span>
          </div>
        </div>
        <div class="lane">
          <span class="lane__name">Availability</span>
          <div class="lane__track">
            <span class="bar bar--availability" :style="place({ start: OPEN, end: CLOSE })">Office hours</span>
          </div>
        </div>
        <div class="lane">
          <span class="lane__name">Blocked</span>
          <div class="lane__track">
            <span v-for="b in blocked" :key="b.start" class="bar bar--blocked" :style="place(b)" />
          </div>
        </div>
        <div class="lane">
          <span class="lane__name">Appointments</span>
          <div class="lane__track">
            <span v-for="a in appointments" :key="`${a.start}-${a.end}`" class="bar bar--appointment" :style="place(a)" />
          </div>
        </div>
        <div class="lane">
          <span class="lane__name">Bookable</span>
          <div class="lane__track">
            <span v-for="s in free" :key="s.start" class="bar bar--slot" :style="place(s)" />
          </div>
        </div>
      </div>

      <p class="mt-6 text-sm font-semibold text-highlighted">
        Pick a slot to book it, pick it again to cancel
      </p>
      <div class="slots">
        <button
          v-for="slot in slots"
          :key="`${slot.start}-${slot.end}`"
          type="button"
          class="slot-btn"
          :aria-pressed="matching(slot) >= 0"
          :disabled="!slot.available && matching(slot) < 0"
          @click="toggle(slot)"
        >
          {{ toTime(slot.start) }}
        </button>
      </div>
    </div>

    <div class="play__code">
      <pre class="code" tabindex="0" aria-label="PHP code for this example"><span class="c">// Who can be booked, and when?</span>
<span class="k">$doctor</span>-&gt;getBookableSlots(
    date: <span class="s">'2025-01-15'</span>,
    slotDuration: <span class="n">{{ duration }}</span>,
    bufferMinutes: <span class="n">{{ buffer }}</span>,
);</pre>
      <pre class="code" tabindex="0" aria-label="First bookable slot"><span class="c">// First free slot that day</span>
<template v-if="free[0]">[
    <span class="s">'start_time'</span> =&gt; <span class="s">'{{ toTime(free[0].start) }}'</span>,
    <span class="s">'end_time'</span>   =&gt; <span class="s">'{{ toTime(free[0].end) }}'</span>,
    <span class="s">'is_available'</span> =&gt; <span class="k">true</span>,
]</template><template v-else><span class="c">// none left, the day is full</span></template></pre>
      <div class="play__result" aria-live="polite">
        <p class="play__count">
          {{ free.length }}
        </p>
        <p>bookable {{ free.length === 1 ? 'slot' : 'slots' }} left out of {{ slots.length }}</p>
      </div>
    </div>
  </div>
</template>
