import axios, { AxiosError } from 'axios'
import type { AxiosResponse } from 'axios'
import Cookies from 'js-cookie'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

// Flag to prevent multiple refresh token requests
let isRefreshing = false
let failedQueue: Array<{
  resolve: (token: string) => void
  reject: (error: AxiosError) => void
}> = []

const processQueue = (error: AxiosError | null, token?: string) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else if (token) {
      prom.resolve(token)
    }
  })

  isRefreshing = false
  failedQueue = []
}

axiosInstance.interceptors.request.use((config) => {
  const token = Cookies.get('access_token')
  if (token) config.headers['Authorization'] = `Bearer ${token}`
  return config
})

axiosInstance.interceptors.response.use(
  (res: AxiosResponse) => res,
  async (err: AxiosError) => {
    const originalRequest = err.config as any

    if (err.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`
            return axiosInstance(originalRequest)
          })
          .catch((error) => {
            // Clear auth and redirect to login on final failure
            Cookies.remove('access_token')
            localStorage.removeItem('user')
            window.location.href = '/login'
            return Promise.reject(error)
          })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        // Attempt to refresh token (if your API has a refresh endpoint)
        // For now, we'll clear auth and redirect to login
        const refreshToken = Cookies.get('refresh_token')
        
        if (refreshToken) {
          // If you have a refresh endpoint, use it:
          // const response = await axiosInstance.post('/auth/refresh', { refreshToken })
          // Cookies.set('access_token', response.data.token)
          // processQueue(null, response.data.token)
          // return axiosInstance(originalRequest)
        }

        // If no refresh endpoint or refresh fails, clear auth and redirect
        Cookies.remove('access_token')
        Cookies.remove('refresh_token')
        localStorage.removeItem('user')
        
        processQueue(err, undefined)
        window.location.href = '/login'
        return Promise.reject(err)
      } catch (refreshError) {
        processQueue(err as AxiosError, undefined)
        Cookies.remove('access_token')
        Cookies.remove('refresh_token')
        localStorage.removeItem('user')
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(err)
  },
)

export default axiosInstance
