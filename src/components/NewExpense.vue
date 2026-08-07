<script setup>
import { expensesStore } from "@/services/expensesStore.js";
import { ref, computed, defineAsyncComponent } from "vue";

const formData = ref({
  description: "",
  category: "",
  date: "",
  amount: null,
});
const error = ref("");

const errors = ref({
  description: false,
  category: false,
  date: false,
  amount: false,
});

const hasError = computed(
    () =>
        errors.value.description ||
        errors.value.category ||
        errors.value.date ||
        errors.value.amount
);

const checkForm = () => {
  errors.value.description = formData.value.description.length < 4;
  errors.value.category = !formData.value.category;
  errors.value.date = !formData.value.date;
  errors.value.amount = !formData.value.amount || formData.value.amount <= 0;

  return !hasError.value;
};

const categories = [
  {
    name: "Еда",
    icon: defineAsyncComponent(() => import("@/assets/icons/bag.svg")),
  },
  {
    name: "Транспорт",
    icon: defineAsyncComponent(() => import("@/assets/icons/car.svg")),
  },
  {
    name: "Жилье",
    icon: defineAsyncComponent(() => import("@/assets/icons/house.svg")),
  },
  {
    name: "Развлечения",
    icon: defineAsyncComponent(() => import("@/assets/icons/gameboy.svg")),
  },
  {
    name: "Образование",
    icon: defineAsyncComponent(() => import("@/assets/icons/teacher.svg")),
  },
  {
    name: "Другое",
    icon: defineAsyncComponent(() => import("@/assets/icons/message-text.svg")),
  },
];

const categoryMapping = {
  Еда: "food",
  Транспорт: "transport",
  Жилье: "housing",
  Развлечения: "joy",
  Образование: "education",
  Другое: "others",
};

const selectCategory = (name) => {
  formData.value.category = name;
  errors.value.category = false;
};

const handleSubmit = async () => {
  if (!checkForm()) {
    return;
  }

  try {
    await expensesStore.addExpense({
      description: formData.value.description,
      category: categoryMapping[formData.value.category],
      date: formData.value.date,
      sum: formData.value.amount,
    });

    resetForm();
    error.value = "";
    alert("Расход успешно добавлен!");
  } catch (err) {
    error.value = err.response?.data?.error || "Произошла ошибка при сохранении расхода";
  }
};

const resetForm = () => {
  formData.value = {
    description: "",
    category: "",
    date: "",
    amount: null,
  };

  errors.value = {
    description: false,
    category: false,
    date: false,
    amount: false,
  };
};
</script>

<template>
  <div class="new-expense-modal">
    <h2>Новый расход</h2>
    <form @submit.prevent="handleSubmit" novalidate>
      <div class="form-group">
        <label>Описание: <span v-if="errors.description" class="star">*</span></label>
        <input
          v-model="formData.description"
          type="text"
          placeholder="Введите описание"
          :class="{ filled: formData.description, 'input-error': errors.description }"
          @focus="errors.description = false"
        />
      </div>

      <div class="form-group">
        <label>Категория: <span v-if="errors.category" class="star">*</span></label>
        <div class="category-grid">
          <div
            v-for="category in categories"
            :key="category.name"
            class="category-card"
            :class="{ active: formData.category === category.name }"
            @click="selectCategory(category.name)"
          >
            <component :is="category.icon" class="category-icon" />
            <span class="category-name">{{ category.name }}</span>
          </div>
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Дата: <span v-if="errors.date" class="star">*</span></label>
          <input
            v-model="formData.date"
            type="date"
            :class="{ filled: formData.date, 'input-error': errors.date }"
            @focus="errors.date = false"
          />
        </div>

        <div class="form-group">
          <label>Сумма: <span v-if="errors.amount" class="star">*</span></label>
          <input
            v-model.number="formData.amount"
            type="number"
            placeholder="0"
            :class="{ filled: formData.amount, 'input-error': errors.amount }"
            @focus="errors.amount = false"
          />
        </div>
      </div>

      <p v-if="error" class="error">{{ error }}</p>
      <button
        type="submit"
        class="submit-button"
        :class="{ 'button-error': hasError }"
      >
        Добавить расход
      </button>
    </form>
  </div>
</template>

<style lang="scss" scoped>
.new-expense-modal {
  background: #ffffff;
  border-radius: 30px;
  padding: 24px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  max-width: 500px;
  width: 379px;

  h2 {
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 24px;
    color: #000000;
  }
}

.form-group {
  margin-bottom: 20px;

  label {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
    color: #666666;
  }

  input {
    width: 313px;
    padding: 12px 16px;
    border: 0.5px solid #999999;
    border-radius: 8px;
    font-size: 16px;
    transition: all 0.3s ease;
    box-sizing: border-box;

    &:focus {
      outline: 2px solid #7334EA;
      border-color: transparent;
    }
  }

  input.filled {
    background-color: #F1EBFD;
    border-color: #7334EA;
  }

  input.input-error {
    background-color: #FFEBEB;
    border-color: #999999;
  }
}

.star {
  color: red;
}

.submit-button.button-error {
  background: #999999;
}

.category-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: flex-start;
}

.category-card {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 31px;
  min-width: 60px; 
  padding: 8px 20px;
  background: #f4f5f6;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.2s;
  box-sizing: border-box;
  border: 1px solid transparent;

  &:hover {
    .category-icon {
      color: #7334ea;
    }
  }

  &.active {
    background: rgba(115, 52, 234, 0.1);
    border-color: #7334ea;

    .category-icon,
    .category-name {
      color: #7334ea !important;
    }

    :deep(svg) {
      fill: currentColor !important;
    }
  }
}

.category-icon {
  flex-shrink: 0; 
  display: flex;
  align-items: center;
  color: #000000;
  transition: color 0.2s;

  :deep(svg) {
    width: 1.5em;
    height: 1.5em;
    min-width: 24px;
    min-height: 24px;
  }
}

.category-name {
  font-size: 14px;
  color: #000000;
  white-space: nowrap; 
  transition: color 0.2s;
}

.form-row {
  display: block;
}

.submit-button {
  width: 100%;
  padding: 10px 20px;
  background: #7334ea;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

input,
.submit-button {
  height: 48px;
  box-sizing: border-box;
}
</style>
