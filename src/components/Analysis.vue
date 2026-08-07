<template>
  <div class="container">
    <h1>Анализ расходов</h1>
    <div class="content-wrapper">
<!--       Календарь -->
      <Calendar
        :selected-start="selectedStartDate"
        :selected-end="selectedEndDate"
        @date-selected="logDates"
      />
<!--       График  -->
      <Chart
        :expenses="chartReadyData"
        :start-date="formattedStartDate"
        :end-date="formattedEndDate"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { expensesStore } from "@/services/expensesStore.js";
import Calendar from "./Calendar.vue";
import Chart from "./Chart.vue";

// Даты
const today = new Date();

const selectedStartDate = ref(
  new Date(today.getFullYear(), today.getMonth(), 1)
);
const selectedEndDate = ref(
  new Date(today.getFullYear(), today.getMonth() + 1, 0)
);
const errorMessage = ref(null);
const chartReadyData = ref([]);

const logDates = (start, end) => {
  selectedStartDate.value = start;
  selectedEndDate.value = end;
  loadExpenses();
};

const loadExpenses = async () => {
  try {
    if (!selectedStartDate.value || !selectedEndDate.value) return;

    chartReadyData.value = [];

    const result = await expensesStore.getPeriodExpenses(
      selectedStartDate.value,
      selectedEndDate.value
    );

    chartReadyData.value = result;
  } catch (error) {
    handleError("Ошибка загрузки", error);
  }
};

// Обработчик ошибок
const handleError = (context, error) => {
  console.error(context, error);
  errorMessage.value = error.message;
};

// Форматированные даты
const formatDate = (date) => {
  if (!date) return "";

  const dayAndMonth = date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  });

  return `${dayAndMonth} ${date.getFullYear()}`;
};

const formattedStartDate = computed(() => formatDate(selectedStartDate.value));
const formattedEndDate = computed(() => formatDate(selectedEndDate.value));

onMounted(() => {
  loadExpenses();
});
</script>

<style lang="scss" scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 0;
}

h1 {
  font-size: 32px;
  color: #000000;
  margin-bottom: 48px;
  font-weight: 700;
}

.content-wrapper {
  display: flex;
  gap: 30px;
  align-items: flex-start;
  position: relative;
}

.error-status {
  margin-top: 20px;
  color: #e53e3e;
  font-size: 14px;
  padding: 10px;
  border: 1px solid #fed7d7;
  border-radius: 6px;
  background: #fff5f5;
}
</style>
