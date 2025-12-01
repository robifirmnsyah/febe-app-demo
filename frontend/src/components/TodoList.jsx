import { useState, useEffect } from 'react'
import { todoApi } from '../services/api'
import { authService } from '../services/supabase'
import TodoForm from './TodoForm'
import TodoItem from './TodoItem'

export default function TodoList({ user }) {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadTodos()
  }, [])

  const loadTodos = async () => {
    try {
      setLoading(true)
      const response = await todoApi.getAll()
      setTodos(response.data || [])
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (todoData) => {
    try {
      const response = await todoApi.create(todoData)
      setTodos([response.data, ...todos])
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  const handleUpdate = async (id, todoData) => {
    try {
      const response = await todoApi.update(id, todoData)
      setTodos(todos.map(todo => todo.id === id ? response.data : todo))
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  const handleToggle = async (id, isDone) => {
    try {
      const response = await todoApi.toggleDone(id, isDone)
      setTodos(todos.map(todo => todo.id === id ? response.data : todo))
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Yakin ingin menghapus todo ini?')) return

    try {
      await todoApi.delete(id)
      setTodos(todos.filter(todo => todo.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  const handleLogout = async () => {
    try {
      await authService.signOut()
      localStorage.removeItem('supabase-session')
      window.location.reload()
    } catch (err) {
      console.error('Logout error:', err)
    }
  }

  const completedCount = todos.filter(t => t.is_done).length
  const totalCount = todos.length

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>📝 My Todos</h1>
          <p style={styles.subtitle}>
            {user?.email} • {completedCount}/{totalCount} completed
          </p>
        </div>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </div>

      <div style={styles.content}>
        <TodoForm onSubmit={handleCreate} />

        {error && (
          <div style={styles.error}>
            {error}
            <button onClick={() => setError(null)} style={styles.errorClose}>
              ✕
            </button>
          </div>
        )}

        {loading ? (
          <div style={styles.loading}>Loading todos...</div>
        ) : todos.length === 0 ? (
          <div style={styles.empty}>
            <p style={styles.emptyText}>🎉 No todos yet!</p>
            <p style={styles.emptySubtext}>Create your first todo above</p>
          </div>
        ) : (
          <div style={styles.todoList}>
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f5f5f5',
    padding: '20px',
  },
  header: {
    maxWidth: '800px',
    margin: '0 auto 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    margin: '0 0 4px 0',
  },
  subtitle: {
    fontSize: '14px',
    color: '#666',
    margin: 0,
  },
  logoutButton: {
    padding: '8px 16px',
    background: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'opacity 0.3s',
  },
  content: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  error: {
    padding: '12px 16px',
    background: '#fee',
    color: '#c33',
    borderRadius: '8px',
    marginBottom: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorClose: {
    background: 'none',
    border: 'none',
    color: '#c33',
    fontSize: '16px',
    cursor: 'pointer',
    padding: '0 4px',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    color: '#666',
    fontSize: '16px',
  },
  empty: {
    textAlign: 'center',
    padding: '60px 20px',
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  emptyText: {
    fontSize: '24px',
    margin: '0 0 8px 0',
  },
  emptySubtext: {
    fontSize: '14px',
    color: '#666',
    margin: 0,
  },
  todoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
}
