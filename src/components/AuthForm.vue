<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { authStore } from '@/services/authStore.js'
import Header from "@/components/Header.vue";

const router = useRouter()

const props = defineProps({
  isSignUp: {
    type: Boolean,
    required: true
  }
})

const name = ref('')
const login = ref('')
const password = ref('')
const errors = ref({
  name: false,
  login: false,
  password: false
})

const hasError = computed(
    () => errors.value.name || errors.value.login || errors.value.password
)

const checkForm = () => {
  errors.value.name = props.isSignUp && name.value.length < 3
  errors.value.login = login.value.length < 3
  errors.value.password = password.value.length < 3

  return !hasError.value
}

const handleSubmit = async () => {
  if (!checkForm()) {
    clearFields()
    authStore.error.value = 'Ошибка ввода'
    return
  }

  try {
    const credentials = {
      login: login.value,
      password: password.value
    }

    if (props.isSignUp) {
      credentials.name = name.value
    }
    const result = props.isSignUp
        ? await authStore.register(credentials)
        : await authStore.login(credentials)

    if (result.success) {
      resetForm()
      router.push('/expenses')
    }
  } catch {
    errors.value.login = true
    errors.value.password = true
    clearFields()
  }
}

const clearFields = () => {
  name.value = ''
  login.value = ''
  password.value = ''
}

const resetForm = () => {
  clearFields()
  errors.value.name = false
  errors.value.login = false
  errors.value.password = false
  authStore.error.value = null
}
</script>

<template>
  <Header />
  <div class="login-container">
    <form @submit.prevent="handleSubmit" novalidate>

      <h2>
        {{ isSignUp ? 'Регистрация' : 'Вход' }}
      </h2>

      <div class="input-box" v-if="isSignUp">
        <input
            v-model="name"
            :placeholder="errors.name ? '' : 'Имя'"
            autocomplete="name"
            :class="{ 'input-error': errors.name }"
            @focus="errors.name = false"
        />
        <span v-if="errors.name" class="error-text">Имя <b>*</b></span>
      </div>

      <div class="input-box">
        <input
            v-model="login"
            :placeholder="errors.login ? '' : 'Эл. почта'"
            autocomplete="username"
            :class="{ 'input-error': errors.login }"
            @focus="errors.login = false"
        />
        <span v-if="errors.login" class="error-text">Эл. почта <b>*</b></span>
      </div>

      <!-- Пароль -->
      <div class="input-box">
        <input
            type="password"
            v-model="password"
            :placeholder="errors.password ? '' : 'Пароль'"
            :autocomplete="isSignUp ? 'new-password' : 'current-password'"
            :class="{ 'input-error': errors.password }"
            @focus="errors.password = false"
        />
        <span v-if="errors.password" class="error-text">Пароль <b>*</b></span>
      </div>

      <button
          type="submit"
          :disabled="authStore.isLoading.value"
          :class="{ 'button-error': hasError }"
      >
        {{ isSignUp ? 'Зарегистрироваться' : 'Войти' }}
        <span v-if="authStore.isLoading.value">
          ...
        </span>
      </button>

      <div class="form-footer">
        <p
            v-if="authStore.error.value"
            class="error"
        >
          Упс! Введенные вами данные некорректны. Введите данные корректно и повторите попытку.
        </p>
      </div>

      <div
          v-show="!isSignUp"
          class="modal__form-group"
      >
        <p>
          Нужно зарегистрироваться?
        </p>

        <RouterLink
            to="/signup"
            class="modal__link"
            @click="resetForm"
        >
          Регистрируйтесь здесь
        </RouterLink>
      </div>

      <div
          v-show="isSignUp"
          class="modal__form-group"
      >
        <p>
          Уже есть аккаунт?
        </p>

        <RouterLink
            to="/signin"
            class="modal__link"
            @click="resetForm"
        >
          Войдите здесь
        </RouterLink>
      </div>
    </form>
  </div>
</template>


<style lang="scss" scoped>
.login-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: #f0f0f0;
  padding: 20px;
}

form {
  width: 380px;
  border: 1px solid #e0e0e0;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.13);
  background: white;
  box-sizing: border-box;


  h2 {
    text-align: center;
    font-size: 24px;
    font-weight: Bold;
    color: #000000;
  }
}

input,
button {
  width: 100%;
  padding: 12px 10px;
  margin-bottom: 12px;
  border: 0.5px solid #999999;
  border-radius: 8px;
  font-size: 12px;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

input:not(:placeholder-shown) {
  background-color: #F1EBFD;
  border-color: #7334EA;
}

button {
  background-color: #7334EA;
  color: white;
  border: none;
  margin-top: 10px;
  margin-bottom: 0;
  font-weight: 600;

  &:hover {
    background-color: #4a008f;
  }
}

.error {
  color: red;
  font-size: 12px;
  letter-spacing: 0%;
  font-weight: 400;
  line-height: 150%;
  margin: 10px 0;
}

p {
  margin: 10px 0;
}

input:focus {
  outline: 2px solid #7334EA;
  border-color: transparent;
}

.form-footer {
  text-align: center;
  margin-top: 20px;
}

.modal__form-group {
  text-align: center;
  /*margin-top: 15px;*/
}

.modal__form-group p,
.modal__form-group a {
  color: #999999;
  font-size: 12px;
  font-weight: 400;
  line-height: 150%;
  letter-spacing: 0;
  margin: 0;
}
.modal__form-group a {
  text-decoration: underline;
  text-underline-offset: 5px;
}

.modal__link {
  color: #7334EA;
  text-decoration: none;
  transition: color 0.3s;

  &:hover {
    text-decoration: underline;
    color: #4a008f;
  }
}

input.input-error {
  background-color: #FFEBEB;
}

.input-box {
  position: relative;
}

.error-text {
  position: absolute;
  left: 0;
  top: 0;
  padding: 12px 10px;
  border: 0.5px solid transparent;
  font-size: 12px;
  color: #999999;
  pointer-events: none;
}

.error-text b {
  color: red;
  font-weight: 400;
}

button.button-error,
button.button-error:hover {
  background-color: #999999;
}
</style>
