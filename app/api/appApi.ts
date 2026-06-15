const BASE_URL = import.meta.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1'

function getToken(): string | null {
  return localStorage.getItem('token')
}

function clearAuth(): void {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

function handleUnauthorized(): void {
  clearAuth()
  if (window.location.pathname !== '/auth/sign-in') {
    window.location.href = '/auth/sign-in'
  }
}

function getHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  const token = getToken()
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  return headers
}

async function handleResponse<T>(promise: Promise<T>): Promise<T> {
  try {
    return await promise
  } catch (error: any) {
    if (error?.response?.status === 401) {
      handleUnauthorized()
    }
    throw error
  }
}

export const api = {
  get<T = any>(url: string, params?: Record<string, any>): Promise<T> {
    return handleResponse(
      $fetch<T>(`${BASE_URL}${url}`, {
        method: 'GET',
        params,
        headers: getHeaders(),
      })
    )
  },
  post<T = any>(url: string, body?: any): Promise<T> {
    return handleResponse(
      $fetch<T>(`${BASE_URL}${url}`, {
        method: 'POST',
        body,
        headers: getHeaders(),
      })
    )
  },
  patch<T = any>(url: string, body?: any): Promise<T> {
    return handleResponse(
      $fetch<T>(`${BASE_URL}${url}`, {
        method: 'PATCH',
        body,
        headers: getHeaders(),
      })
    )
  },
  put<T = any>(url: string, body?: any): Promise<T> {
    return handleResponse(
      $fetch<T>(`${BASE_URL}${url}`, {
        method: 'PUT',
        body,
        headers: getHeaders(),
      })
    )
  },
  delete<T = any>(url: string): Promise<T> {
    return handleResponse(
      $fetch<T>(`${BASE_URL}${url}`, {
        method: 'DELETE',
        headers: getHeaders(),
      })
    )
  },
}
