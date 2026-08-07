<script setup>
import ExpensesTable from "./ExpensesTable.vue";
import NewExpense from "./NewExpense.vue";
</script>

<template>
  <div class="container">
    <h1>Мои расходы</h1>
    <div class="content-wrapper">
      <ExpensesTable />
      <NewExpense />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.container {
  max-width: 100%;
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
}
</style>

