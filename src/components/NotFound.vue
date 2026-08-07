<script setup>
</script>

<template>
  <div class="error-container">
    <h1>404</h1>
    <h2>Такой страницы нет</h2>
    <p> Похоже вы заплутали.</p>
    <router-link to="/" class="back-link">
      Возвращайтесь на главную страницу.
    </router-link>
  </div>
</template>

<style lang="scss" scoped>
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: #f0f0f0;
  padding: 20px;
}

h1 {
  font-size: 150px;
  color: #7334EA;
  margin-bottom: 20px;
}

h2 {
  font-size: 24px;
  color: #000000;
  margin-bottom: 20px;
}

p {
  font-size: 16px;
  color: #666;
  margin-bottom: 30px;
  text-align: center;
}

.back-link {
  display: inline-block;
  padding: 10px 20px;
  background-color: #7334EA;
  color: white;
  border-radius: 3px;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.3s;
}

.back-link:hover {
  background-color: #4a008f;
}
</style>