<script setup>
import { ref, computed, onMounted, nextTick } from "vue";

const props = defineProps({
  selectedStart: Date,
  selectedEnd: Date,
});

const emit = defineEmits(["date-selected"]);

const normalizeDate = (date) =>
    date ? new Date(date.getFullYear(), date.getMonth(), date.getDate()) : null;

const startDate = ref(normalizeDate(props.selectedStart));
const endDate = ref(normalizeDate(props.selectedEnd));

const selectDate = (clickedDate) => {
  const normalized = normalizeDate(clickedDate);
  if (!normalized) return;

  if (!startDate.value) {
    // 1ое число
    startDate.value = normalized;
  } else if (!endDate.value) {
    // 2ое число
    if (normalized.getTime() === startDate.value.getTime()) {
      resetSelection();
    } else {
      endDate.value = normalized;
      if (endDate.value < startDate.value) {
        [startDate.value, endDate.value] = [endDate.value, startDate.value];
      }
    }
  } else {
    // 3ий клик - отмена
    resetSelection();
    startDate.value = normalized;
  }

  emitSelection();
};

const resetSelection = () => {
  startDate.value = null;
  endDate.value = null;
};

const emitSelection = () => {
  emit("date-selected", startDate.value, endDate.value || startDate.value);
};

const isSingleDay = computed(
    () => startDate.value?.getTime() === endDate.value?.getTime()
);

const isDateSelected = (date) =>
    date &&
    ((startDate.value && date.getTime() === startDate.value.getTime()) ||
        (endDate.value && date.getTime() === endDate.value.getTime()));

const isDateInRange = (date) =>
    date &&
    startDate.value &&
    endDate.value &&
    date > startDate.value &&
    date < endDate.value;

const groupedDates = computed(() => {
  const result = [];
  const now = new Date();

  let current = new Date(now.getFullYear(), now.getMonth() - 6, 1);

  for (let i = 0; i < 13; i++) {
    result.push({
      month: current.getMonth(),
      year: current.getFullYear(),
      dates: generateMonthDates(current),
    });
    current.setMonth(current.getMonth() + 1);
  }

  return result;
});

// чек
const isCurrentMonth = (monthGroup) => {
  const now = new Date();
  return (
      monthGroup.month === now.getMonth() && monthGroup.year === now.getFullYear()
  );
};

onMounted(() => {
  nextTick(() => {
    const currentMonthIndex = groupedDates.value.findIndex(isCurrentMonth);
    const monthElements = document.querySelectorAll(".month-group");
    const scrollBox = document.querySelector(".calendar-scroll");
    if (monthElements[currentMonthIndex]) {
      scrollBox.scrollTop = monthElements[currentMonthIndex].offsetTop;
    }
  });
});

function generateMonthDates(monthDate) {
  const dates = [];
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const startDay = (firstDay.getDay() + 6) % 7;
  for (let i = 0; i < startDay; i++) dates.push(null);

  for (let d = 1; d <= lastDay.getDate(); d++) {
    dates.push(new Date(year, month, d));
  }

  return dates;
}

const formatMonth = (monthIndex, year) => {
  const monthName = new Date(year, monthIndex).toLocaleString("ru-RU", {
    month: "long",
  });
  return `${monthName[0].toUpperCase()}${monthName.slice(1)} ${year}`;
};
</script>

<template>
  <div class="calendar-container">
    <h2>Период</h2>
    <div class="calendar-wrapper">
      <div class="calendar-header">
        <div
          v-for="day in ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']"
          :key="day"
          class="day-header"
        >
          {{ day }}
        </div>
      </div>

      <div class="calendar-scroll">
        <div
          v-for="(monthGroup, index) in groupedDates"
          :key="index"
          class="month-group"
          :class="{ 'current-month': isCurrentMonth(monthGroup) }"
        >
          <div class="month-header">
            {{ formatMonth(monthGroup.month, monthGroup.year) }}
          </div>

          <div class="month-days">
            <div
              v-for="(date, di) in monthGroup.dates"
              :key="di"
              class="day-cell"
              :class="{
                empty: !date,
                selected: isDateSelected(date),
                'in-range': isDateInRange(date),
                'single-day': isSingleDay && isDateSelected(date),
              }"
              @click="date && selectDate(date)"
            >
              {{ date ? date.getDate() : "" }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.calendar-container {
  flex: 0 0 400px;
  background: white;
  border-radius: 30px;
  padding: 25px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.13);
}
h2 {
  font-size: 20px;
  color: #2d3748;
  margin-bottom: 20px;
}
.calendar-wrapper {
  border-radius: 8px;
  height: 500px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.calendar-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  position: sticky;
  top: 0;
  z-index: 2;
  border-bottom: 0.5px solid #999999;
}

.calendar-scroll {
  flex: 1;
  overflow-y: auto;
  position: relative;
}

.month-group {
  padding: 0 8px;
}

.month-header {
  padding: 16px 8px;
  font-weight: 500;
  color: #2d3748;
  background: white;
  box-shadow: 0 2px 4px -2px rgba(0, 0, 0, 0.05);
}

.month-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  padding-bottom: 12px;
}

.day-header {
  text-align: center;
  font-size: 12px;
  color: #999999;
  padding: 8px;
  width: 36px;
  margin: 0 auto;
}

.day-cell {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
  margin: 2px auto;
  color: #000000;
  background: #F4F5F6;

  &.selected {
    background: #F1EBFD;
    color: #6d28d9;
  }

  &.in-range {
    background: #F1EBFD;
    color: #6d28d9;
  }

  &.empty {
    visibility: hidden;
    pointer-events: none;
  }

  &.single-day {
    background: #6d28d9 !important;
    color: white !important;
    font-weight: bold;
    animation: pulse 0.5s ease-in-out infinite;
  }
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}
</style>
