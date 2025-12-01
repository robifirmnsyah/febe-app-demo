import { useState, useEffect } from 'react'
import { authService } from './services/supabase'
import Auth from './components/Auth'
import TodoList from './components/TodoList'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      try {
        const session = await authService.getSession()
        if (session) {
          setUser(session.user)
          // Save session to localStorage
          localStorage.setItem('supabase-session', JSON.stringify(session))
        }
      } catch (error) {
        console.error('Auth check error:', error)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()

    // Listen to auth state changes
    const { data: { subscription } } = authService.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          setUser(session.user)
          localStorage.setItem('supabase-session', JSON.stringify(session))
        } else if (event === 'SIGNED_OUT') {
          setUser(null)
          localStorage.removeItem('supabase-session')
        }
      }
    )

    return () => {
      subscription?.unsubscribe()
    }
  }, [])

  if (loading) {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}>Loading...</div>
      </div>
    )
  }

  return (
    <div style={styles.app}>
      {user ? (
        <TodoList user={user} />
      ) : (
        <Auth onAuthSuccess={setUser} />
      )}
    </div>
  )
}

const styles = {
  app: {
    minHeight: '100vh',
  },
  loading: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f5f5f5',
  },
  spinner: {
    fontSize: '18px',
    color: '#667eea',
  },
}

export default App
