<script setup>
import Header from "@/components/Header.vue";
</script>

<template>
  <div class="layout">
    <Header />
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style lang="scss" scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f0f0f0;
}

.content {
  flex: 1;
  padding: 20px 120px;
}
</style>
