import axios from 'axios'
import { API_URL } from './auth.js'


export function getExpenses(token) {
  return axios.get(`${API_URL}/transactions`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
}

export function addExpense(data, token) {
  return axios.post(`${API_URL}/transactions`, JSON.stringify(data), {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': null
    }
  })
}

export function deleteExpense(id, token) {
  return axios.delete(`${API_URL}/transactions/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
}
