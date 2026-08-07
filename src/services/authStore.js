import { ref } from 'vue'
import {
  login,
  register
} from '@/api/auth.js'

const user = ref(
  JSON.parse(localStorage.getItem('user')) || null
)

const error = ref(null)
const isLoading = ref(false)

export const authStore = {
    user,
    error,
    isLoading,

  async login(data) {

    try {

      isLoading.value = true
      error.value = null

      const response = await login(data)

      const userData = response.data.user

      user.value = userData

      localStorage.setItem(
        'user',
        JSON.stringify(userData)
      )

      return {
        success:true
      }

    } catch(err) {

      error.value =
        err.response?.data?.error ||
        'Ошибка входа'

      throw err

    } finally {
      isLoading.value=false
    }
  },

  async register(data){

    try {
      isLoading.value=true
      error.value=null

      const response = await register(data)

      const userData = response.data.user

      user.value=userData

      localStorage.setItem(
        'user',
        JSON.stringify(userData)
      )

      return {
        success:true
      }

    } catch(err){

      error.value =
        err.response?.data?.error ||
        'Ошибка регистрации'

      throw err

    } finally {
      isLoading.value=false
    }
  },

  logout(){
    user.value=null
    localStorage.removeItem('user')
  }
}
