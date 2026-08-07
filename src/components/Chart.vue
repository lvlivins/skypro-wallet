<script setup>
import { ref, onMounted, onUpdated, computed } from "vue";
import ChartDataLabels from 'chartjs-plugin-datalabels';
import Chart from "chart.js/auto";

const props = defineProps({
  categories: {
    type: Array,
    default: () => [
      "Еда",
      "Транспорт",
      "Жилье",
      "Развлечения",
      "Образование",
      "Другое",
    ],
  },
  expenses: {
    type: Array,
    default: () => [],
  },
  startDate: String,
  endDate: String,
});

const normalizedCategories = {
  food: "Еда",
  transport: "Транспорт",
  housing: "Жилье",
  joy: "Развлечения",
  education: "Образование",
  others: "Другое",
};

const chartCanvas = ref(null);
let chartInstance = null;

const chartData = computed(() => {
  const data = new Array(props.categories.length).fill(0);


  props.expenses.forEach(({ category, sum }) => {
    const russianCategory = normalizedCategories[category] || "Другое";
    const index = props.categories.indexOf(russianCategory);
    if (index !== -1) data[index] += Number(sum) || 0;
  });

  return data;
});

const formattedTotal = computed(() => {
  const total = chartData.value.reduce((acc, val) => acc + val, 0);
  return new Intl.NumberFormat("ru-RU").format(total);
});

const periodLabel = computed(() => {
  if (!props.startDate || !props.endDate) {
    return "Не выбран период";
  }
  return `${props.startDate} — ${props.endDate}`;
});

Chart.register(ChartDataLabels);
Chart.defaults.font.family = 'Montserrat';

const formatBarLabel = (value) => {
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
};

const initChart = () => {
  if (chartInstance) chartInstance.destroy();

  if (!chartCanvas.value) return;

  const ctx = chartCanvas.value.getContext('2d');

  chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: props.categories,
      datasets: [
        {
          label: 'Расходы по категориям',
          data: chartData.value,
          backgroundColor: [
            '#D9B6FF',
            '#FFB53D',
            '#6EE4FE',
            '#B0AEFF',
            '#BCEC30',
            '#FFB9B8',
          ],
          borderColor: '#ffffff',
          borderWidth: 2,
          borderRadius: 12,
          borderSkipped: false,
          barThickness: 94,
          minBarLength: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      events: [],
      layout: {
        padding: { top: 30 }
      },
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false },
        datalabels: {
          anchor: 'end',
          align: 'top',
          formatter: formatBarLabel,
          color: '#000000',
          font: {
            size: 16,
            weight: 600,
            lineHeight: 1
          }
        }
      },
      scales: {
        y: { display: false },
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            color: '#000000',
            font: {
              size: 12,
              weight: 400,
              lineHeight: 1
            }
          }
        }
      }
    }
  });
};

onMounted(initChart);
onUpdated(initChart);
</script>

<template>
  <div class="chart-container">
    <div class="chart-title">
      <h2>{{ formattedTotal }} ₽</h2>
      <p>Расходы за <b>{{ periodLabel }}</b></p>
    </div>
    <div class="chart">
      <canvas ref="chartCanvas"></canvas>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.chart-container {
  background: white;
  border-radius: 30px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.13);
  padding: 32px;
  width: 700px;
}

.chart-title {
  margin-bottom: 20px;
  font-size: 12px;

  h2 {
    font-size: 24px;
    color: #000000;
    margin-bottom: 4px;
    font-weight: 700;
  }

  p {
    font-size: 14px;
    color: #999999;
  }
}

.chart {
  width: 636px;
  height: 358px;
  position: relative;
}
</style>
