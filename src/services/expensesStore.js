import { ref } from 'vue'
import {
  getExpenses as getExpensesFromApi,
  addExpense as addExpenseToApi,
  deleteExpense as deleteExpenseFromApi
} from '@/api/expenses'

import { authStore } from './authStore'

const expenses = ref([])
const error = ref(null)

function getToken() {
  const currentUser = authStore.user.value

  if (!currentUser || !currentUser.token) {
    throw new Error('Нет токена, нужно войти заново')
  }

  return currentUser.token
}

export const expensesStore = {
  state: expenses, error,
  async getExpenses(){
    try {
      const token = getToken()
      const response =
        await getExpensesFromApi(token)

      expenses.value = response.data
    }
    catch(err){
      error.value =
        'Не удалось загрузить расходы'

      throw err
    }
  },

  async addExpense(data){

    try{
      const token = getToken()

      await addExpenseToApi(
        data,
        token
      )

      await this.getExpenses()
    }
    catch(err){
      error.value =
        'Не удалось добавить расход'
      throw err
    }
  },

  async deleteExpense(id){

    try{
      const token = getToken()

      await deleteExpenseFromApi(
        id,
        token
      )

      // у транзакций с сервера идентификатор называется _id, а не id
      expenses.value =
        expenses.value.filter(
          item=>item._id!==id
        )
    }
    catch(err){
      error.value =
        'Не удалось удалить расход'
      throw err
    }
  },

  async getPeriodExpenses(startDate, endDate){

    await this.getExpenses()

    const result = []

    for (const item of expenses.value) {
      const itemDate = new Date(item.date)

      const day = new Date(
        itemDate.getFullYear(),
        itemDate.getMonth(),
        itemDate.getDate()
      )

      if (day >= startDate && day <= endDate) {
        result.push(item)
      }
    }

    return result
  }
}
