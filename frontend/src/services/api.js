const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api'

// Helper untuk membuat request dengan authorization header
const makeRequest = async (endpoint, options = {}) => {
  const session = JSON.parse(localStorage.getItem('supabase-session'))
  const token = session?.access_token

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || data.error || 'Request failed')
  }

  return data
}

export const todoApi = {
  // Get all todos
  async getAll() {
    return makeRequest('/todos')
  },

  // Get single todo
  async getById(id) {
    return makeRequest(`/todos/${id}`)
  },

  // Create todo
  async create(todoData) {
    return makeRequest('/todos', {
      method: 'POST',
      body: JSON.stringify(todoData),
    })
  },

  // Update todo
  async update(id, todoData) {
    return makeRequest(`/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(todoData),
    })
  },

  // Delete todo
  async delete(id) {
    return makeRequest(`/todos/${id}`, {
      method: 'DELETE',
    })
  },

  // Toggle todo status
  async toggleDone(id, isDone) {
    return makeRequest(`/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ is_done: !isDone }),
    })
  }
}
