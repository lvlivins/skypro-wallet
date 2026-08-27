<script setup>
import { computed, onMounted } from "vue";
import { expensesStore } from "@/services/expensesStore.js";

const categoryTranslations = {
  food: "Еда",
  transport: "Транспорт",
  housing: "Жилье",
  joy: "Развлечения",
  education: "Образование",
  others: "Другое",
};

// Форматирование даты
const formatDate = (isoDate) => {
  const options = {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  };
  return new Date(isoDate).toLocaleDateString("ru-RU", options);
};

const processedExpenses = computed(() => {
  return [...expensesStore.state.value]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((expense) => ({
      ...expense,
      translatedCategory:
        categoryTranslations[expense.category] || expense.category,
      formattedDate: formatDate(expense.date),
    }));
});

onMounted(() => {
  expensesStore.getExpenses();
});

const handleDeleteExpense = async (id) => {
  if (confirm("Уверены, что хотите удалить эту запись?")) {
    try {
      await expensesStore.deleteExpense(id);
    } catch {
      alert("Произошла ошибка при удалении");
    }
  }
};
</script>

<template>
  <div class="table-container">
    <h2 class="h2__var">Таблица расходов</h2>
    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Описание</th>
            <th>Категория</th>
            <th>Дата</th>
            <th>Сумма</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="expense in processedExpenses" :key="expense._id">
            <td>{{ expense.description }}</td>
            <td>{{ expense.translatedCategory }}</td>
            <td>{{ expense.formattedDate }}</td>
            <td>{{ expense.sum.toLocaleString() }} ₽</td>
            <td>
              <img
                  src="../assets/icons/bag.svg"
                  alt="Удалить"
                  class="delete-icon"
                  @click="handleDeleteExpense(expense._id)"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.table-container {
  flex: 1;
  background: white;
  border-radius: 30px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.13);
  padding: 20px;
  overflow: hidden;

  .h2__var {
    padding: 12px 16px;
  }

  .table-scroll {
    max-height: 500px;
    overflow: auto;
  }

  table {
    width: 100%;
    min-width: 379px;
    border-collapse: collapse;

    thead {
      border-bottom: 0.5px solid #999999;
    }

    th,
    td {
      padding: 12px 16px;
      vertical-align: middle;
      text-align: left;
      white-space: nowrap;
    }

    th {
      color: #999999;
      font-weight: 600;
      padding-bottom: 5px;
    }
  }
}

.delete-icon {
  width: 20px;
  height: 20px;
  cursor: pointer;
  transition: opacity 0.3s;
  min-width: 20px;

  &:hover {
    opacity: 0.7;
  }
}

th:last-child,
td:last-child {
  width: 40px;
  text-align: center;
  padding-right: 8px;
}
</style>


