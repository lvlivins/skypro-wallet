<script setup>
import { authStore } from "@/services/authStore";
import { useRouter } from "vue-router";

const router = useRouter();

const handleLogout = () => {
  authStore.logout();
  router.replace("/signin");
};
</script>

<template>
  <header class="header">
    <div class="logo">
      <img src="../assets/logo.svg" alt="Логотип" />
    </div>

    <nav class="desktop-nav" v-if="authStore.user.value">
      <router-link
        to="/expenses"
        class="nav-link"
        :exact-active-class="'active'"
      >
        Мои расходы
      </router-link>
      <router-link
        to="/analysis"
        class="nav-link"
        :exact-active-class="'active'"
      >
        Анализ расходов
      </router-link>
    </nav>

    <div class="nav-container" v-if="authStore.user.value">
      <button class="logout-btn" @click="handleLogout">
        Выйти
      </button>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 120px;
  background: #ffffff;
  position: relative;
}

.logo {
  cursor: pointer;

  img {
    height: 20px;
    display: block;
  }
}

.desktop-nav {
  display: flex;
  gap: 2rem;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.nav-link {
  color: #000000;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 170%;
  position: relative;

  &:hover:not(.active) {
    color: #7334EA;
  }

  &.active {
    color: #6d28d9;

    &::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -4px;
      width: 100%;
      height: 2px;
      background: #6d28d9;
    }
  }
}

.nav-container {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.logout-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #000000;
  font-size: 14px;
  font-weight: 600;
  padding: 0;
  transition: color 0.2s ease;

  &:hover {
    color: #7334EA;
  }
}
</style>
