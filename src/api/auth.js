import axios from 'axios'

export const API_URL = 'https://wedev-api.sky.pro/api'

// Вход: POST https://wedev-api.sky.pro/api/user/login
export function login(data) {
  return axios.post(`${API_URL}/user/login`, JSON.stringify(data), {
    headers: {
      'Content-Type': null
    }
  })
}

// Регистрация: POST https://wedev-api.sky.pro/api/user
export function register(data) {
  return axios.post(`${API_URL}/user`, JSON.stringify(data), {
    headers: {
      'Content-Type': null
    }
  })
}
