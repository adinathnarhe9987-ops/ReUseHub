const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8001'

const TOKEN_STORAGE_KEY = 'reusehub_access_token'

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY)
  } catch {
    return null
  }
}

export function setStoredToken(token) {
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, token)
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export function clearStoredToken() {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
  } catch {
    // Ignore storage errors
  }
}

async function parseErrorMessage(response, fallbackMessage) {
  try {
    const data = await response.json()
    if (typeof data?.detail === 'string') {
      return data.detail
    }
    if (Array.isArray(data?.detail) && data.detail.length > 0) {
      return data.detail[0]?.msg || fallbackMessage
    }
  } catch {
    // Ignore JSON parse errors
  }
  return fallbackMessage
}

/**
 * Fetch backend health status from FastAPI /api/v1/health endpoint.
 */
export async function getHealthStatus() {
  const response = await fetch(`${API_BASE_URL}/api/v1/health`)
  if (!response.ok) {
    throw new Error(`Health check failed with status ${response.status}`)
  }
  return response.json()
}

export async function registerUser(payload) {
  const response = await fetch(`${API_BASE_URL}/api/v1/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    const message = await parseErrorMessage(
      response,
      'Registration failed. Please check your details.',
    )
    throw new Error(message)
  }
  return response.json()
}

export async function loginUser(payload) {
  const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    const message = await parseErrorMessage(
      response,
      'Sign in failed. Please check your credentials.',
    )
    throw new Error(message)
  }
  return response.json()
}

export async function fetchCurrentUser(token) {
  const response = await fetch(`${API_BASE_URL}/api/v1/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  if (!response.ok) {
    const message = await parseErrorMessage(
      response,
      'Session expired. Please sign in again.',
    )
    throw new Error(message)
  }
  return response.json()
}
