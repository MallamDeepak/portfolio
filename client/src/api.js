import axios from 'axios'

// In development we want to let Vite proxy requests to /api -> http://localhost:5000
// So when VITE_API_BASE is not set, use an empty baseURL which preserves /api paths.
const baseURL = import.meta.env.VITE_API_BASE || ''

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  // Optional: set a sensible timeout for dev
  timeout: 10000,
})

export default api
